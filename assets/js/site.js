// Sònia Recuerda · small interactions: mobile menu, experience map, contact form.
(function () {
  'use strict';

  // ---------- mobile menu ----------
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? toggle.dataset.labelClose : toggle.dataset.labelOpen;
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // ---------- map ----------
  var map = document.querySelector('[data-map]');
  var dataEl = document.getElementById('map-data');
  if (map && dataEl) {
    var data = JSON.parse(dataEl.textContent);
    var metaEl = map.querySelector('[data-card-meta]');
    var titleEl = map.querySelector('[data-card-title]');
    var textEl = map.querySelector('[data-card-text]');
    var paths = map.querySelectorAll('.map__country');
    var chips = map.querySelectorAll('.chip');

    var select = function (key) {
      var c = data[key];
      if (!c) return;
      metaEl.textContent = c.name + ' · ' + c.years;
      titleEl.textContent = c.role;
      textEl.textContent = c.text;
      paths.forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-country') === key);
      });
      chips.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-country') === key));
      });
    };

    paths.forEach(function (p) {
      var key = p.getAttribute('data-country');
      p.addEventListener('mouseenter', function () { select(key); });
      p.addEventListener('click', function () { select(key); });
    });
    chips.forEach(function (b) {
      var key = b.getAttribute('data-country');
      b.addEventListener('click', function () { select(key); });
      b.addEventListener('mouseenter', function () { select(key); });
    });
  }

  // ---------- contact form (opens the visitor's email app) ----------
  var form = document.querySelector('.contact__form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('input, textarea').forEach(function (el) {
        var ok = el.checkValidity() && el.value.trim() !== '';
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && valid) {
          el.focus();
          valid = false;
        }
      });
      if (!valid) return;
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var body = message + '\n\n— ' + name + ' (' + email + ')';
      var href =
        'mailto:' + form.dataset.mailto +
        '?subject=' + encodeURIComponent(form.dataset.subject + ': ' + name) +
        '&body=' + encodeURIComponent(body);
      window.location.href = href;
    });
  }
})();
