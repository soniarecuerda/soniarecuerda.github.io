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
    var linkWrap = map.querySelector('[data-card-link]');
    var link = linkWrap && linkWrap.querySelector('a');
    var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    var current = null;

    var select = function (key) {
      var c = data[key];
      if (!c) return;
      current = key;
      metaEl.textContent = c.name + ' · ' + c.years;
      if (linkWrap) {
        linkWrap.hidden = !c.url;
        if (c.url) link.href = c.url;
      }
      titleEl.textContent = c.role;
      textEl.textContent = c.text;
      paths.forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-country') === key);
      });
      chips.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-country') === key));
      });
    };

    // Click goes to the country's case page. On touch screens the first tap shows the card
    // and a second tap (or the link in the card) opens the page.
    var open = function (key) {
      var c = data[key];
      if (c && c.url && (canHover || current === key)) {
        window.location.href = c.url;
        return;
      }
      select(key);
    };

    paths.forEach(function (p) {
      var key = p.getAttribute('data-country');
      p.addEventListener('mouseenter', function () { select(key); });
      p.addEventListener('click', function () { open(key); });
    });
    chips.forEach(function (b) {
      var key = b.getAttribute('data-country');
      b.addEventListener('click', function () { open(key); });
      b.addEventListener('mouseenter', function () { select(key); });
    });
  }

  // ---------- contact form (sent through Web3Forms; Sònia's address is never in the page) ----------
  var form = document.querySelector('.contact__form');
  if (form) {
    var status = form.querySelector('.contact__status');
    var button = form.querySelector('button[type="submit"]');
    var fields = form.querySelectorAll('input[required], textarea[required]');
    var setStatus = function (text, state) {
      status.textContent = text;
      status.setAttribute('data-state', state || '');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      fields.forEach(function (el) {
        var ok = el.checkValidity() && el.value.trim() !== '';
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        setStatus(form.dataset.invalid, 'error');
        firstInvalid.focus();
        return;
      }

      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = typeof value === 'string' ? value.trim() : value;
      });

      button.disabled = true;
      setStatus(form.dataset.sending, 'sending');

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
        .then(function (res) {
          return res.json().catch(function () { return { success: false }; });
        })
        .then(function (json) {
          if (json && json.success) {
            form.reset();
            fields.forEach(function (el) { el.removeAttribute('aria-invalid'); });
            setStatus(form.dataset.success, 'success');
          } else {
            setStatus(form.dataset.error, 'error');
          }
        })
        .catch(function () {
          setStatus(form.dataset.error, 'error');
        })
        .then(function () {
          button.disabled = false;
        });
    });
  }
})();
