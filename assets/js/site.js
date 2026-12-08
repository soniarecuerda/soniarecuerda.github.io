// Sònia Recuerda · small interactions: filters, experience map, contact form.
(function () {
  'use strict';

  // ---------- filters (experience and work) and "show more roles" ----------
  document.querySelectorAll('[data-filter-scope]').forEach(function (scope) {
    var tabs = scope.querySelectorAll('[data-filter]');
    var moreBtn = scope.querySelector('[data-more]');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        scope.setAttribute('data-active', t.getAttribute('data-filter'));
        tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
      });
    });
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        var open = scope.getAttribute('data-collapsed') === 'true';
        scope.setAttribute('data-collapsed', open ? 'false' : 'true');
        moreBtn.setAttribute('aria-expanded', String(open));
        moreBtn.textContent = open ? moreBtn.dataset.labelLess : moreBtn.dataset.labelMore;
      });
    }
  });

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

    // Hover (mouse) or tap (touch) shows the country in the card. There are no case pages for now.
    var open = function (key) { select(key); };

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
    select('burkina');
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
            var first = form.querySelector('input[name="reason"]');
            if (first) first.checked = true;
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
