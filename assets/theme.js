(function () {
  var KEY = 'scalura-theme';

  function current() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    return saved === 'dark' ? 'dark' : 'light';
  }

  function apply(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    var root = document.documentElement;
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0B1220' : '#1A3C8F');
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      var dark = next === 'dark';
      buttons[i].setAttribute('aria-pressed', dark ? 'true' : 'false');
      buttons[i].setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    try { localStorage.setItem(KEY, next); } catch (e) {}
  }

  function toggle() {
    apply(current() === 'dark' ? 'light' : 'dark');
  }

  apply(current());

  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-theme-toggle]');
    if (!btn) return;
    event.preventDefault();
    toggle();
  });
})();
