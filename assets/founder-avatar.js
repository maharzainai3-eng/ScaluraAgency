/* Swap this path for Zain's headshot when it is ready: /assets/founder/zain.jpg */
var FOUNDER_AVATAR_SRC = '/assets/logo_icon.png';

(function () {
  if (document.getElementById('founder-dock')) return;

  var PHOTO = /\/zain\.jpg(?:$|\?)/.test(FOUNDER_AVATAR_SRC);
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CHAT_WIDGET_ID = '2tpOJzbtfUGIxaQaapEp';

  var dock = document.createElement('div');
  dock.id = 'founder-dock';
  dock.className = 'founder-dock' + (PHOTO ? ' founder-uses-photo' : '');

  var tip = document.createElement('div');
  tip.className = 'founder-tip';
  tip.setAttribute('role', 'status');
  tip.hidden = true;
  tip.innerHTML = '<p>Hi, I\'m Zain</p>';
  var tipClose = document.createElement('button');
  tipClose.type = 'button';
  tipClose.className = 'founder-tip-close';
  tipClose.setAttribute('aria-label', 'Dismiss greeting');
  tipClose.textContent = '\u00D7';
  tip.appendChild(tipClose);

  var launcher = document.createElement('button');
  launcher.type = 'button';
  launcher.className = 'founder-launcher';
  launcher.setAttribute('aria-haspopup', 'dialog');
  launcher.setAttribute('aria-expanded', 'false');
  launcher.setAttribute('aria-controls', 'founder-dialog');
  launcher.setAttribute('aria-label', 'Open a note from Zain, founder of Scalura');
  launcher.innerHTML = '<span class="founder-face"><img alt="" width="64" height="64"><span class="founder-dot" aria-hidden="true"></span></span>';

  dock.appendChild(tip);
  dock.appendChild(launcher);

  var backdrop = document.createElement('div');
  backdrop.className = 'founder-backdrop';
  backdrop.hidden = true;

  var dialog = document.createElement('div');
  dialog.id = 'founder-dialog';
  dialog.className = 'founder-dialog' + (PHOTO ? ' founder-uses-photo' : '');
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'founder-dialog-title');
  dialog.hidden = true;
  dialog.innerHTML =
    '<div class="founder-hero"><img alt="" width="72" height="72"></div>' +
    '<div class="founder-dialog-body">' +
      '<div class="founder-dialog-top">' +
        '<span class="founder-dialog-avatar"><img alt="" width="48" height="48"></span>' +
        '<h2 id="founder-dialog-title">Zain, Founder of Scalura</h2>' +
        '<button type="button" class="founder-close" aria-label="Close">\u00D7</button>' +
      '</div>' +
      '<div class="founder-copy">' +
        '<p>Hi, I\'m Zain. Scalura helps North American service businesses get found and get booked.</p>' +
        '<p>We work with HVAC, plumbing, roofing, and remodeling companies, and with dental and medical clinics.</p>' +
        '<p>That work is SEO, ads, websites, and the lead-capture and follow-up systems that carry an inquiry through to a booking.</p>' +
      '</div>' +
      '<ul class="founder-chips">' +
        '<li>SEO</li><li>Ads</li><li>Websites</li><li>Lead capture</li><li>Follow-up</li>' +
      '</ul>' +
      '<div class="founder-actions">' +
        '<a class="founder-cta founder-cta-primary" data-founder-audit href="#book">Get your $500 audit</a>' +
        '<button type="button" class="founder-cta founder-cta-secondary" data-founder-chat>Chat with us</button>' +
      '</div>' +
      '<a class="founder-linkedin" href="https://pk.linkedin.com/in/aizain" target="_blank" rel="noopener">LinkedIn</a>' +
    '</div>';

  document.body.appendChild(backdrop);
  document.body.appendChild(dialog);
  document.body.appendChild(dock);

  var images = dock.querySelectorAll('img');
  var dialogImages = dialog.querySelectorAll('img');
  Array.prototype.forEach.call(images, setSrc);
  Array.prototype.forEach.call(dialogImages, setSrc);
  function setSrc(img) { img.src = FOUNDER_AVATAR_SRC; }

  var audit = dialog.querySelector('[data-founder-audit]');
  if (document.getElementById('book')) audit.setAttribute('href', '#book');
  else if (document.getElementById('audit-form')) audit.setAttribute('href', '#audit-form');
  else audit.setAttribute('href', '/#book');

  var closeBtn = dialog.querySelector('.founder-close');
  var chatBtn = dialog.querySelector('[data-founder-chat]');
  var lastFocus = null;

  function focusable() {
    return Array.prototype.filter.call(
      dialog.querySelectorAll('a[href], button:not([disabled])'),
      function (el) { return !el.closest('[hidden]'); }
    );
  }

  function openDialog() {
    lastFocus = document.activeElement;
    hideTip(false);
    backdrop.hidden = false;
    dialog.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
      dialog.classList.add('is-open');
      closeBtn.focus();
    });
  }

  function closeDialog() {
    dialog.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    launcher.setAttribute('aria-expanded', 'false');
    var done = function () {
      dialog.hidden = true;
      backdrop.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    if (reduced) done();
    else window.setTimeout(done, 220);
  }

  function hideTip(remember) {
    tip.classList.remove('is-in');
    tip.hidden = true;
    if (remember) {
      try { sessionStorage.setItem('scalura-founder-tip', 'off'); } catch (err) {}
    }
  }

  function openChat() {
    var lc = window.leadConnector;
    try {
      if (lc && lc.chatWidget && typeof lc.chatWidget.openWidget === 'function') {
        lc.chatWidget.openWidget();
        closeDialog();
        return;
      }
    } catch (err) {}
    closeDialog();
    var contact = document.getElementById('book') || document.getElementById('audit-form') || document.getElementById('contact') || document.querySelector('a[href^="mailto:"], a[href^="tel:"]');
    if (contact && contact.scrollIntoView) {
      contact.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  }

  function cornerWidget() {
    var nodes = document.querySelectorAll('iframe, [id*="chat"], [class*="chat-widget"]');
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (dock.contains(el) || dialog.contains(el)) continue;
      var src = (el.getAttribute('src') || '') + ' ' + (el.id || '') + ' ' + String(el.className || '');
      if (!/chat|leadconnector|msgsndr|widget/i.test(src)) continue;
      if (src.indexOf('widget/booking/' + CHAT_WIDGET_ID) !== -1) continue;
      var style = window.getComputedStyle(el);
      if (style.position !== 'fixed' && style.position !== 'absolute') continue;
      var rect = el.getBoundingClientRect();
      if (rect.width < 36 || rect.height < 36) continue;
      if (rect.right > vw - 8 && rect.bottom > vh - 8 && (vw - rect.left) < 160 && (vh - rect.top) < 180) return true;
    }
    return false;
  }

  function placeDock() {
    var bottom = 20;
    var bar = document.querySelector('.mobile-sticky-bar, .mobile-bar');
    if (bar && window.getComputedStyle(bar).display !== 'none') {
      bottom = bar.offsetHeight + 14;
    }
    if (cornerWidget()) bottom += 72;
    dock.style.bottom = bottom + 'px';
    if (window.innerWidth > 640) dialog.style.bottom = (bottom + 80) + 'px';
    else dialog.style.bottom = '0px';
  }

  launcher.addEventListener('click', function () {
    if (dialog.classList.contains('is-open')) closeDialog();
    else openDialog();
  });
  closeBtn.addEventListener('click', closeDialog);
  backdrop.addEventListener('click', closeDialog);
  chatBtn.addEventListener('click', openChat);
  tipClose.addEventListener('click', function () { hideTip(true); });
  audit.addEventListener('click', closeDialog);

  document.addEventListener('keydown', function (event) {
    if (!dialog.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog();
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

  placeDock();
  window.addEventListener('resize', placeDock);
  window.setTimeout(placeDock, 800);
  window.setTimeout(placeDock, 2500);

  var greeted = false;
  try { greeted = sessionStorage.getItem('scalura-founder-tip') === 'off'; } catch (err) {}
  if (!greeted) {
    window.setTimeout(function () {
      if (dialog.classList.contains('is-open')) return;
      tip.hidden = false;
      requestAnimationFrame(function () { tip.classList.add('is-in'); });
    }, reduced ? 0 : 1200);
  }
})();
