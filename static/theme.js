(function () {
  'use strict';
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var initialTheme = function () { return media.matches ? 'dark' : 'light'; };
  var valid = function (value) { return value === 'light' || value === 'dark'; };
  var hasStored = false;
  var preference = initialTheme();
  var transition;
  try {
    var stored = window.localStorage.getItem('rt-theme');
    if (valid(stored)) {
      preference = stored;
      hasStored = true;
    }
  } catch (_) { /* Use the initial device appearance if storage is unavailable. */ }
  function apply() {
    var dark = preference === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    var colors = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < colors.length; i += 1) {
      colors[i].setAttribute('content', dark ? '#000000' : '#ffffff');
    }
  }
  function notify() {
    if (typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('rt-theme-sync', { detail: preference }));
    }
  }
  apply();
  window.addEventListener('rt-theme-change', function (event) {
    if (!valid(event.detail)) return;
    preference = event.detail;
    hasStored = true;
    try { window.localStorage.setItem('rt-theme', preference); } catch (_) { /* Keep the in-memory preference. */ }
    // Crossfade del cambio de tema con View Transitions cuando está disponible.
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (transition) transition.skipTransition();
    if (typeof document.startViewTransition === 'function' && !calm) {
      var current = document.startViewTransition(apply);
      transition = current;
      current.finished.catch(function () {}).then(function () {
        if (transition === current) transition = null;
      });
    } else apply();
    notify();
  });
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', function () {
      if (hasStored) return;
      preference = initialTheme();
      apply();
      notify();
    });
  }
  window.addEventListener('storage', function (event) {
    if (event.key !== 'rt-theme' && event.key !== null) return;
    if (valid(event.newValue)) {
      preference = event.newValue;
      hasStored = true;
    } else {
      preference = initialTheme();
      hasStored = false;
    }
    apply();
    notify();
  });
})();
