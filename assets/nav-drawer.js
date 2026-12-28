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

  function setDrawer(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-drawer-open', open);
    if (open) {
      closeBtn.focus();
    } else {
      closeGroups();
      openBtn.focus();
    }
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
      setDrawer(false);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawer(false);
    }
  });
})();
