(function () {
  var openBtn = document.getElementById('openNavDrawer');
  var closeBtn = document.getElementById('closeNavDrawer');
  var drawer = document.getElementById('mobileNavDrawer');
  if (!openBtn || !closeBtn || !drawer) return;

  openBtn.setAttribute('aria-controls', 'mobileNavDrawer');
  openBtn.setAttribute('aria-expanded', 'false');
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', 'Site menu');

  function focusable() {
    return Array.prototype.filter.call(
      drawer.querySelectorAll('a[href], button:not([disabled])'),
      function (el) {
        return !el.closest('[inert]');
      }
    );
  }

  function setGroup(btn, open) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!panel) return;
    panel.classList.toggle('is-open', open);
    if (open) panel.removeAttribute('inert');
    else panel.setAttribute('inert', '');
  }

  function closeGroups() {
    drawer.querySelectorAll('[data-drawer-toggle]').forEach(function (btn) {
      setGroup(btn, false);
    });
  }

  function setDrawer(open, restoreFocus) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.classList.toggle('nav-drawer-open', open);
    document.body.classList.toggle('nav-drawer-open', open);
    if (open) {
      closeBtn.focus();
    } else {
      closeGroups();
      if (restoreFocus !== false) openBtn.focus();
    }
  }

  function samePageHash(href) {
    if (!href) return '';
    if (href.charAt(0) === '#') return href;
    try {
      var url = new URL(href, location.href);
      if (url.origin === location.origin && url.pathname === location.pathname && url.hash) {
        return url.hash;
      }
    } catch (err) {}
    return '';
  }

  function focusHashTarget(hash) {
    if (!hash || hash.charAt(0) !== '#') return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  openBtn.addEventListener('click', function () {
    setDrawer(true);
  });
  closeBtn.addEventListener('click', function () {
    setDrawer(false);
  });

  drawer.querySelectorAll('[data-drawer-toggle]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (panel) panel.setAttribute('inert', '');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      setGroup(btn, open);
    });
  });

  drawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      var href = link.getAttribute('href') || '';
      var hash = samePageHash(href);
      setDrawer(false, !hash);
      if (hash) focusHashTarget(hash);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (!drawer.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      setDrawer(false);
      return;
    }
    if (event.key !== 'Tab') return;
    var items = focusable();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
