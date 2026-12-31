(function () {
  var drawer = document.getElementById('mobileNavDrawer');
  var openBtn = document.getElementById('openNavDrawer');
  var pill = document.getElementById('navPill');
  var header = document.querySelector('header');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced && pill) pill.classList.add('is-reduced');

  function desktop() {
    return window.innerWidth >= 1025;
  }

  function closePanels() {
    if (!pill) return;
    pill.classList.remove('is-open');
    pill.classList.remove('is-expanded');
    var buttons = pill.querySelectorAll('.nav-pill__btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-expanded', 'false');
      var panel = document.getElementById(buttons[i].getAttribute('aria-controls'));
      if (panel) panel.hidden = true;
    }
  }

  function openPanel(btn) {
    closePanels();
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    pill.classList.add('is-open');
  }

  function syncPill() {
    if (!pill) return;
    if (drawer && !drawer.hidden) return;
    var on = desktop() && window.scrollY > 72;
    document.body.classList.toggle('is-nav-pill', on);
    pill.hidden = !on;
    if (header) {
      if (on) header.setAttribute('inert', '');
      else header.removeAttribute('inert');
    }
    if (!on) closePanels();
  }

  if (pill) {
    var skipHoverClick = false;
    var touchClick = false;
    var holdPanels = false;
    function pillShown() {
      return pill.classList.contains('is-expanded') || pill.classList.contains('is-open') || pill.classList.contains('is-reduced');
    }
    pill.addEventListener('pointerdown', function (event) {
      touchClick = event.pointerType === 'touch' || event.pointerType === 'pen';
      holdPanels = true;
    });
    document.addEventListener('pointerup', function () {
      window.setTimeout(function () { holdPanels = false; }, 0);
    });
    document.addEventListener('pointercancel', function () {
      holdPanels = false;
    });
    pill.addEventListener('click', function (event) {
      var menuTarget = event.target.closest('.nav-pill__link, .nav-pill__btn, .nav-pill__panel a');
      if (touchClick && !pillShown() && !menuTarget) {
        event.preventDefault();
        pill.classList.add('is-expanded');
        return;
      }
      if (!event.target.closest('a, button')) {
        pill.classList.add('is-expanded');
      }
      var btn = event.target.closest('.nav-pill__btn');
      if (!btn || !pill.contains(btn)) return;
      var open = btn.getAttribute('aria-expanded') === 'true';
      if (open && event.pointerType === 'mouse' && skipHoverClick) {
        skipHoverClick = false;
        return;
      }
      if (open) closePanels();
      else openPanel(btn);
    });
    var items = pill.querySelectorAll('.nav-pill__item');
    for (var n = 0; n < items.length; n++) {
      items[n].addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'touch') return;
        var btn = this.querySelector('.nav-pill__btn');
        if (btn) {
          openPanel(btn);
          skipHoverClick = true;
        }
      });
      items[n].addEventListener('pointerleave', function (event) {
        if (event.pointerType === 'touch') return;
        skipHoverClick = false;
        var panel = this.querySelector('.nav-pill__panel');
        if (panel && panel.contains(document.activeElement)) return;
        closePanels();
      });
    }
    pill.addEventListener('keydown', function (event) {
      touchClick = false;
      if (event.key !== 'Escape') return;
      skipHoverClick = false;
      var open = pill.querySelector('.nav-pill__btn[aria-expanded="true"]');
      closePanels();
      if (open) open.focus();
    });
    pill.addEventListener('focusout', function (event) {
      if (holdPanels) return;
      if (pill.contains(event.relatedTarget)) return;
      closePanels();
    });
    document.addEventListener('click', function (event) {
      if (!pill || pill.hidden || pill.contains(event.target)) return;
      closePanels();
    });
  }

  var stack = ['root'];

  function paintLayers() {
    if (!drawer) return;
    var current = stack[stack.length - 1];
    var under = stack.length > 1 ? stack[stack.length - 2] : '';
    drawer.classList.toggle('has-sub', stack.length > 1);
    var viewport = drawer.querySelector('.layer-drawer__viewport');
    if (viewport) viewport.scrollLeft = 0;
    var layers = drawer.querySelectorAll('.layer-drawer__layer');
    for (var i = 0; i < layers.length; i++) {
      var name = layers[i].getAttribute('data-layer');
      layers[i].classList.toggle('is-current', name === current);
      layers[i].classList.toggle('is-under', name === under);
      layers[i].setAttribute('aria-hidden', name === current ? 'false' : 'true');
      if (name === current) layers[i].removeAttribute('inert');
      else layers[i].setAttribute('inert', '');
    }
    var openers = drawer.querySelectorAll('[data-layer-open]');
    for (var j = 0; j < openers.length; j++) {
      openers[j].setAttribute('aria-expanded', openers[j].getAttribute('data-layer-open') === current ? 'true' : 'false');
    }
  }

  function focusables() {
    return Array.prototype.filter.call(
      drawer.querySelectorAll('a[href], button:not([disabled])'),
      function (el) {
        if (el.closest('.layer-drawer__call')) return true;
        var layer = el.closest('.layer-drawer__layer');
        return layer && layer.classList.contains('is-current');
      }
    );
  }

  var lockY = 0;

  function lockPage() {
    lockY = window.scrollY || window.pageYOffset || 0;
    document.body.style.position = 'fixed';
    document.body.style.top = '-' + lockY + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.documentElement.classList.add('nav-lock');
  }

  function unlockPage(nextTop) {
    var html = document.documentElement;
    var previous = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    html.classList.remove('nav-lock');
    window.scrollTo(0, typeof nextTop === 'number' ? nextTop : lockY);
    html.style.scrollBehavior = previous;
  }

  function hashOnThisPage(href) {
    if (!href) return '';
    if (href.charAt(0) === '#') return href;
    var path = location.pathname;
    var onHome = path === '/' || path === '/index.html';
    if (onHome && href.indexOf('/#') === 0) return href.slice(1);
    return '';
  }

  function setPageInert(on) {
    var kids = document.body.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el === drawer || el.tagName === 'SCRIPT') continue;
      if (on) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    }
  }

  function openDrawer() {
    if (!drawer) return;
    stack = ['root'];
    paintLayers();
    drawer.hidden = false;
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Menu');
    setPageInert(true);
    lockPage();
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    var closeBtn = drawer.querySelector('[data-layer-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(nextTop, focusEl) {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    drawer.removeAttribute('aria-modal');
    setPageInert(false);
    syncPill();
    unlockPage(nextTop);
    stack = ['root'];
    paintLayers();
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    if (focusEl && focusEl.focus) {
      if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
      focusEl.focus({ preventScroll: true });
    } else if (openBtn) {
      openBtn.focus();
    }
  }

  if (openBtn && drawer) {
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.setAttribute('aria-controls', 'mobileNavDrawer');
    openBtn.addEventListener('click', function () {
      if (drawer.hidden) openDrawer();
      else closeDrawer();
    });
    drawer.addEventListener('click', function (event) {
      if (event.target.closest('[data-layer-close]')) {
        closeDrawer();
        return;
      }
      var opener = event.target.closest('[data-layer-open]');
      if (opener) {
        stack.push(opener.getAttribute('data-layer-open'));
        paintLayers();
        var back = drawer.querySelector('.layer-drawer__layer.is-current [data-layer-back]');
        if (back) back.focus();
        return;
      }
      if (event.target.closest('[data-layer-back]')) {
        var leaving = stack.length > 1 ? stack.pop() : '';
        paintLayers();
        var backTo = leaving ? drawer.querySelector('[data-layer-open="' + leaving + '"]') : null;
        if (backTo) backTo.focus();
        return;
      }
      var link = event.target.closest('a');
      if (link) {
        var hash = hashOnThisPage(link.getAttribute('href'));
        if (hash.length > 1) {
          event.preventDefault();
          var target = document.querySelector(hash);
          var nextTop = lockY;
          if (target) {
            nextTop = 0;
            var node = target;
            while (node) {
              nextTop += node.offsetTop || 0;
              node = node.offsetParent;
            }
            nextTop = Math.max(0, nextTop - 88);
          }
          closeDrawer(nextTop, target);
          if (history.pushState) history.pushState(null, '', hash);
          return;
        }
        closeDrawer();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (drawer.hidden) {
        if (event.key === 'Escape') closePanels();
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        if (stack.length > 1) {
          var leaving = stack.pop();
          paintLayers();
          var backTo = drawer.querySelector('[data-layer-open="' + leaving + '"]');
          if (backTo) backTo.focus();
        } else closeDrawer();
        return;
      }
      if (event.key !== 'Tab') return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (!drawer.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  syncPill();
  window.addEventListener('scroll', syncPill, { passive: true });
  window.addEventListener('resize', syncPill);
})();
