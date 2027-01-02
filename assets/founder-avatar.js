/* Floating button uses the animated headshot. Popup circles use the larger still. */
var FOUNDER_AVATAR_SRC = {
  button: '/assets/founder/zain-avatar-anim-192.webp',
  still: '/assets/founder/zain-avatar-192.webp',
  fallback: '/assets/founder/zain-avatar-192.png',
  popup: '/assets/founder/zain-avatar-320.webp',
  popupFallback: '/assets/founder/zain-avatar-320.png'
};
/* Same placeholder as dental-funnel.html and hvac-funnel.html. Replace all three together. */
var LEAD_WEBHOOK_URL = 'PASTE_GHL_INBOUND_WEBHOOK_URL';

(function () {
  if (document.getElementById('founder-dock')) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function popupPicture(size) {
    return '<picture><source srcset="' + FOUNDER_AVATAR_SRC.popup + '" type="image/webp">' +
      '<img src="' + FOUNDER_AVATAR_SRC.popupFallback + '" alt="" width="' + size + '" height="' + size + '" decoding="async" loading="lazy"></picture>';
  }
  var CHAT_WIDGET_ID = '2tpOJzbtfUGIxaQaapEp';

  var dock = document.createElement('div');
  dock.id = 'founder-dock';
  dock.className = 'founder-dock founder-uses-photo';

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
  launcher.innerHTML = '<span class="founder-face"><picture>' +
    '<source media="(prefers-reduced-motion: reduce)" srcset="' + FOUNDER_AVATAR_SRC.still + '" type="image/webp">' +
    '<source srcset="' + FOUNDER_AVATAR_SRC.button + '" type="image/webp">' +
    '<img src="' + FOUNDER_AVATAR_SRC.fallback + '" alt="" width="64" height="64" decoding="async" loading="eager">' +
    '</picture><span class="founder-dot" aria-hidden="true"></span></span>';

  dock.appendChild(tip);
  dock.appendChild(launcher);

  var backdrop = document.createElement('div');
  backdrop.className = 'founder-backdrop';
  backdrop.hidden = true;

  var dialog = document.createElement('div');
  dialog.id = 'founder-dialog';
  dialog.className = 'founder-dialog founder-uses-photo';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'founder-dialog-title');
  dialog.hidden = true;
  dialog.innerHTML =
    '<div class="founder-pane" data-pane="intro">' +
      '<div class="founder-hero">' + popupPicture(88) + '</div>' +
      '<div class="founder-dialog-body">' +
        '<div class="founder-dialog-top">' +
          '<span class="founder-dialog-avatar">' + popupPicture(48) + '</span>' +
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
      '</div>' +
    '</div>' +
    '<div class="founder-pane" data-pane="form" hidden>' +
      '<div class="founder-form-head">' +
        '<button type="button" class="founder-back" aria-label="Back to introduction">\u2190</button>' +
        '<span class="founder-dialog-avatar">' + popupPicture(40) + '</span>' +
        '<div class="founder-form-heading">' +
          '<h2 id="founder-form-title">Let\'s grow your business.</h2>' +
          '<p>Tell Zain a little about your business and we\'ll get back to you.</p>' +
        '</div>' +
        '<button type="button" class="founder-close founder-close-light" aria-label="Close">\u00D7</button>' +
      '</div>' +
      '<div class="founder-form-body">' +
        '<form id="founder-lead-form" novalidate>' +
          '<div class="founder-field">' +
            '<label for="founder-name">Name</label>' +
            '<input id="founder-name" name="name" type="text" autocomplete="name" required aria-describedby="founder-name-error">' +
            '<p id="founder-name-error" class="founder-field-error" hidden></p>' +
          '</div>' +
          '<div class="founder-field">' +
            '<label for="founder-email">Email</label>' +
            '<input id="founder-email" name="email" type="email" autocomplete="email" required aria-describedby="founder-email-error">' +
            '<p id="founder-email-error" class="founder-field-error" hidden></p>' +
          '</div>' +
          '<div class="founder-field">' +
            '<label for="founder-phone">Phone <span class="founder-optional">(optional)</span></label>' +
            '<input id="founder-phone" name="phone" type="tel" autocomplete="tel">' +
          '</div>' +
          '<div class="founder-field">' +
            '<label for="founder-website">Website</label>' +
            '<input id="founder-website" name="website" type="url" inputmode="url" autocomplete="url" placeholder="https://">' +
          '</div>' +
          '<div class="founder-field">' +
            '<label for="founder-about">Tell us about your business</label>' +
            '<textarea id="founder-about" name="about" rows="3"></textarea>' +
          '</div>' +
          '<div class="founder-field">' +
            '<label for="founder-hear">How did you hear about Scalura?</label>' +
            '<select id="founder-hear" name="hear">' +
              '<option value="">Select one</option>' +
              '<option>Google search</option>' +
              '<option>LinkedIn</option>' +
              '<option>Referral</option>' +
              '<option>Social media</option>' +
              '<option>Other</option>' +
            '</select>' +
          '</div>' +
          '<label class="founder-sms" for="founder-sms">' +
            '<input id="founder-sms" name="sms" type="checkbox" value="yes">' +
            '<span>You may text me about this inquiry. Optional, and not required.</span>' +
          '</label>' +
          '<button type="submit" class="founder-submit">GET STARTED \u00BB</button>' +
          '<p class="founder-hurry">In a hurry? Call us now at <a href="tel:18137967646">1 (813) 796-7646</a></p>' +
        '</form>' +
        '<div class="founder-success" hidden role="status" tabindex="-1">' +
          '<p class="founder-success-title">Thanks! Zain will reach out shortly.</p>' +
          '<p class="founder-success-phone">Call <a href="tel:18137967646">1 (813) 796-7646</a></p>' +
          '<p class="founder-success-book">Pick a time below.</p>' +
          '<iframe class="founder-booking" title="Book a time with Scalura"></iframe>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(backdrop);
  document.body.appendChild(dialog);
  document.body.appendChild(dock);

  var audit = dialog.querySelector('[data-founder-audit]');
  if (document.getElementById('book')) audit.setAttribute('href', '#book');
  else if (document.getElementById('audit-form')) audit.setAttribute('href', '#audit-form');
  else audit.setAttribute('href', '/#book');

  var introPane = dialog.querySelector('[data-pane="intro"]');
  var formPane = dialog.querySelector('[data-pane="form"]');
  var closeBtn = introPane.querySelector('.founder-close');
  var chatBtn = dialog.querySelector('[data-founder-chat]');
  var backBtn = dialog.querySelector('.founder-back');
  var leadForm = document.getElementById('founder-lead-form');
  var successNote = dialog.querySelector('.founder-success');
  var lastFocus = null;
  var STORAGE_KEY = 'scalura-lead-founder';
  var lastSent = '';

  function focusable() {
    return Array.prototype.filter.call(
      dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'),
      function (el) { return !el.closest('[hidden]'); }
    );
  }

  function showIntro() {
    formPane.hidden = true;
    introPane.hidden = false;
    dialog.setAttribute('aria-labelledby', 'founder-dialog-title');
    if (dialog.classList.contains('is-open')) chatBtn.focus();
  }

  function showForm() {
    introPane.hidden = true;
    formPane.hidden = false;
    dialog.setAttribute('aria-labelledby', 'founder-form-title');
    dialog.scrollTop = 0;
    if (successNote.hidden) {
      var name = document.getElementById('founder-name');
      if (name) name.focus();
    } else if (backBtn) {
      backBtn.focus();
    }
  }

  function openDialog() {
    lastFocus = document.activeElement;
    hideTip(false);
    showIntro();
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

  function fieldValue(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || '').trim() : '';
  }

  function emailValid(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setFieldError(id, message) {
    var input = document.getElementById(id);
    var error = document.getElementById(id + '-error');
    var wrap = input ? input.closest('.founder-field') : null;
    if (wrap) wrap.classList.toggle('is-invalid', !!message);
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) {
      error.textContent = message || '';
      error.hidden = !message;
    }
  }

  function webhookReady() {
    return typeof LEAD_WEBHOOK_URL === 'string' && /^https:\/\//i.test(LEAD_WEBHOOK_URL) && LEAD_WEBHOOK_URL.indexOf('PASTE_GHL_INBOUND_WEBHOOK_URL') === -1;
  }

  function beacon(body) {
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(LEAD_WEBHOOK_URL, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
      }
    } catch (err) {}
  }

  function saveFounderLead(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (err) {}
    var body = JSON.stringify(data);
    var fingerprint = body.replace(/,"savedAt":"[^"]*"/, '');
    if (fingerprint === lastSent) return;
    lastSent = fingerprint;
    if (!webhookReady()) return;
    try {
      if (typeof fetch === 'function') {
        fetch(LEAD_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: body
        }).catch(function () { beacon(body); });
        return;
      }
    } catch (err) {}
    beacon(body);
  }

  function submitLead(event) {
    event.preventDefault();
    var name = fieldValue('founder-name');
    var email = fieldValue('founder-email');
    var nameMessage = name ? '' : 'Please enter your name.';
    var emailMessage = !email ? 'Please enter your email.' : (emailValid(email) ? '' : 'Please enter a valid email.');
    setFieldError('founder-name', nameMessage);
    setFieldError('founder-email', emailMessage);
    if (nameMessage || emailMessage) {
      document.getElementById(nameMessage ? 'founder-name' : 'founder-email').focus();
      return;
    }
    var sms = document.getElementById('founder-sms');
    saveFounderLead({
      source: 'founder-popup',
      page: location.pathname,
      name: name,
      email: email,
      phone: fieldValue('founder-phone'),
      website: fieldValue('founder-website'),
      about: fieldValue('founder-about'),
      hearAbout: fieldValue('founder-hear'),
      smsConsent: !!(sms && sms.checked),
      savedAt: new Date().toISOString()
    });
    leadForm.hidden = true;
    var frame = successNote.querySelector('.founder-booking');
    if (frame && !frame.getAttribute('src')) {
      var phone = fieldValue('founder-phone');
      var q = '?name=' + encodeURIComponent(name) + '&email=' + encodeURIComponent(email);
      if (phone) q += '&phone=' + encodeURIComponent(phone);
      frame.setAttribute('src', 'https://api.leadconnectorhq.com/widget/booking/' + CHAT_WIDGET_ID + q);
    }
    dialog.classList.add('founder-dialog--calendar');
    successNote.hidden = false;
    successNote.focus();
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
  dialog.addEventListener('click', function (event) {
    if (event.target.closest('.founder-close')) closeDialog();
    else if (event.target.closest('[data-founder-chat]')) showForm();
    else if (event.target.closest('.founder-back')) showIntro();
  });
  backdrop.addEventListener('click', closeDialog);
  tipClose.addEventListener('click', function () { hideTip(true); });
  audit.addEventListener('click', closeDialog);
  leadForm.addEventListener('submit', submitLead);
  ['founder-name', 'founder-email'].forEach(function (id) {
    var input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') setFieldError(id, '');
    });
  });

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
  // Allow the launcher to move left or right without changing tap-to-open.
  launcher.style.touchAction = 'pan-y';
  launcher.style.cursor = 'grab';
  launcher.title = 'Drag left or right to move';
  launcher.setAttribute('aria-label', 'Open a note from Zain, founder of Scalura. Use left and right arrow keys to move.');
  var dragStart = null;
  var suppressClick = false;
  function setLauncherRight(right) {
    var max = Math.max(8, window.innerWidth - launcher.offsetWidth - 8);
    right = Math.max(8, Math.min(max, right));
    dock.style.right = right + 'px';
    if (window.innerWidth > 640) dialog.style.right = Math.max(16, Math.min(window.innerWidth - 396, right)) + 'px';
    else dialog.style.right = '';
  }
  launcher.addEventListener('pointerdown', function (event) {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    dragStart = { id: event.pointerId, x: event.clientX, right: window.innerWidth - launcher.getBoundingClientRect().right, moved: false };
    launcher.setPointerCapture(event.pointerId);
  });
  launcher.addEventListener('pointermove', function (event) {
    if (!dragStart || event.pointerId !== dragStart.id) return;
    var dx = event.clientX - dragStart.x;
    if (!dragStart.moved && Math.abs(dx) < 6) return;
    dragStart.moved = true;
    launcher.style.cursor = 'grabbing';
    tip.style.display = 'none';
    setLauncherRight(dragStart.right - dx);
  });
  launcher.addEventListener('pointerup', function (event) {
    if (!dragStart || event.pointerId !== dragStart.id) return;
    if (dragStart.moved) { suppressClick = true; window.setTimeout(function () { suppressClick = false; }, 500); }
    dragStart = null;
    launcher.style.cursor = 'grab';
  });
  launcher.addEventListener('pointercancel', function () { dragStart = null; launcher.style.cursor = 'grab'; });
  launcher.addEventListener('click', function (event) { if (suppressClick) { event.preventDefault(); event.stopImmediatePropagation(); suppressClick = false; } }, true);
  launcher.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    tip.style.display = 'none';
    setLauncherRight(window.innerWidth - launcher.getBoundingClientRect().right + (event.key === 'ArrowLeft' ? 24 : -24));
  });
  window.addEventListener('resize', function () { if (dock.style.right) setLauncherRight(parseFloat(dock.style.right)); });
  
})();

