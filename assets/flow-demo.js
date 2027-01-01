(function () {
  var scripts = {
    hvac: {
      call: [
        { who: 'us', text: 'What do you need?' },
        { who: 'them', text: 'The house has no cooling.' },
        { who: 'us', text: 'I can offer a visit.', step: 1 },
        { who: 'us', text: 'A person confirms the time.', step: 2 }
      ],
      chat: [
        { who: 'them', text: 'The AC stopped. Can someone come out?' },
        { who: 'us', text: 'I can take the address.' },
        { who: 'us', text: 'Is there no cooling?' },
        { who: 'them', text: 'Yes, no cooling.' },
        { who: 'us', text: 'A person confirms the time.' }
      ]
    },
    plumbing: {
      call: [
        { who: 'us', text: 'What is going on?' },
        { who: 'them', text: 'Water is leaking under the sink.' },
        { who: 'us', text: 'I can offer a visit.', step: 1 },
        { who: 'us', text: 'A person confirms the time.', step: 2 }
      ],
      chat: [
        { who: 'them', text: 'There is a leak under the sink.' },
        { who: 'us', text: 'Is water still coming out?' },
        { who: 'them', text: 'Yes, it is still leaking.' },
        { who: 'us', text: 'I can offer a visit.' },
        { who: 'us', text: 'A person confirms the time.' }
      ]
    },
    roofing: {
      call: [
        { who: 'us', text: 'What do you need?' },
        { who: 'them', text: 'Water is coming in after the storm.' },
        { who: 'us', text: 'I can offer an inspection.', step: 1 },
        { who: 'us', text: 'A person confirms the time.', step: 2 }
      ]
    },
    remodeling: {
      call: [
        { who: 'us', text: 'What project is this for?' },
        { who: 'them', text: 'A kitchen remodel consult.' },
        { who: 'us', text: 'I can offer a visit.', step: 1 },
        { who: 'us', text: 'A person confirms the time.', step: 2 }
      ]
    },
    dental: {
      call: [
        { who: 'us', text: 'Are you a new patient?' },
        { who: 'them', text: 'Yes. I need a cleaning.' },
        { who: 'us', text: 'I can offer a visit.', step: 1 },
        { who: 'us', text: 'A person confirms the time.', step: 2 }
      ],
      chat: [
        { who: 'them', text: 'Are you taking new patients?' },
        { who: 'us', text: 'I can take your name.' },
        { who: 'us', text: 'What kind of visit?' },
        { who: 'them', text: 'A cleaning.' },
        { who: 'us', text: 'A person confirms the time.' }
      ]
    },
    medical: {
      call: [
        { who: 'us', text: 'What do you need?' },
        { who: 'them', text: 'I need an appointment.' },
        { who: 'us', text: 'I can offer a time.', step: 1 },
        { who: 'us', text: 'A person confirms it.', step: 2 }
      ]
    },
    general: {
      call: [
        { who: 'us', text: 'What do you need?' },
        { who: 'them', text: 'I need someone to come out.' },
        { who: 'us', text: 'I can offer a visit.', step: 1 },
        { who: 'us', text: 'A person confirms the time.', step: 2 }
      ],
      chat: [
        { who: 'them', text: 'Can I book a visit?' },
        { who: 'us', text: 'I can take your name.' },
        { who: 'us', text: 'What do you need?' },
        { who: 'them', text: 'A service visit.' },
        { who: 'us', text: 'A person confirms the time.' }
      ]
    }
  };

  var steps = ['Lead is captured', 'Visit is offered', 'Staff confirm the time', 'Staff own the next step'];
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function build(root) {
    var kind = root.getAttribute('data-flow') === 'chat' ? 'chat' : 'call';
    var scriptName = root.getAttribute('data-script') || 'general';
    var pack = scripts[scriptName] || scripts.general;
    var lines = pack[kind] || scripts.general[kind];
    root.innerHTML = '';
    var stage = document.createElement('div');
    stage.className = 'flow-demo__stage';
    var phone = document.createElement('div');
    phone.className = 'flow-phone';
    phone.innerHTML =
      '<div class="flow-phone__screen">' +
        '<div class="flow-phone__bar">' +
          '<span class="flow-phone__title">' + (kind === 'chat' ? 'Website chat' : 'Call with your AI receptionist') + '</span>' +
          (kind === 'call'
            ? '<span class="flow-callmeta"><span class="flow-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="flow-timer">0:00</span></span>'
            : '') +
        '</div>' +
        '<div class="flow-thread" aria-hidden="true"></div>' +
      '</div>';
    stage.appendChild(phone);
    if (kind === 'call') {
      var hand = document.createElement('div');
      hand.className = 'flow-handoff';
      hand.innerHTML = '<h3>Hand off</h3><ol>' + steps.map(function (label) {
        return '<li>' + label + '</li>';
      }).join('') + '</ol>';
      stage.appendChild(hand);
    }
    root.appendChild(stage);
    var summary = document.createElement('p');
    summary.className = 'visually-hidden';
    summary.textContent = lines.map(function (line) { return line.text; }).join(' ');
    root.appendChild(summary);
    return {
      kind: kind,
      lines: lines,
      thread: root.querySelector('.flow-thread'),
      timer: root.querySelector('.flow-timer'),
      items: root.querySelectorAll('.flow-handoff li'),
      root: root
    };
  }

  function setSteps(demo, count) {
    for (var i = 0; i < demo.items.length; i++) {
      demo.items[i].classList.toggle('is-done', i < count);
      demo.items[i].classList.toggle('is-on', i === count && count < demo.items.length);
    }
  }

  function showFinal(demo) {
    demo.thread.innerHTML = '';
    demo.lines.forEach(function (line) {
      var bubble = document.createElement('div');
      bubble.className = 'flow-bubble is-in ' + (line.who === 'us' ? 'is-us' : 'is-them');
      bubble.textContent = line.text;
      demo.thread.appendChild(bubble);
    });
    setSteps(demo, demo.items.length);
    if (demo.timer) demo.timer.textContent = '0:18';
    demo.root.classList.remove('is-live');
  }

  function wait(ms, signal) {
    var gen = signal.gen;
    return new Promise(function (resolve) {
      signal.waiters.push(resolve);
      var id = setTimeout(function () {
        resolve(!signal.stopped && signal.gen === gen);
      }, ms);
      signal.timers.push(id);
    });
  }

  function play(demo, signal) {
    demo.thread.innerHTML = '';
    setSteps(demo, 0);
    demo.root.classList.add('is-live');
    var seconds = 0;
    if (demo.timer) demo.timer.textContent = '0:00';
    var tick = setInterval(function () {
      seconds += 1;
      if (demo.timer) demo.timer.textContent = Math.floor(seconds / 60) + ':' + pad(seconds % 60);
    }, 1000);
    signal.timers.push(tick);

    var chain = Promise.resolve();
    demo.lines.forEach(function (line, index) {
      chain = chain.then(function () {
        if (signal.stopped) return;
        var typing = document.createElement('div');
        typing.className = 'flow-typing is-on' + (line.who === 'us' ? ' is-us' : '');
        typing.innerHTML = '<span></span><span></span><span></span>';
        demo.thread.appendChild(typing);
        return wait(index === 0 ? 500 : 780, signal).then(function (ok) {
          if (!ok || signal.stopped) return;
          typing.remove();
          var bubble = document.createElement('div');
          bubble.className = 'flow-bubble ' + (line.who === 'us' ? 'is-us' : 'is-them');
          bubble.textContent = line.text;
          demo.thread.appendChild(bubble);
          requestAnimationFrame(function () { bubble.classList.add('is-in'); });
          if (typeof line.step === 'number') setSteps(demo, line.step + 1);
          else if (index === 1) setSteps(demo, 1);
          return wait(700, signal);
        });
      });
    });

    return chain.then(function () {
      if (signal.stopped) return;
      setSteps(demo, demo.items.length);
      demo.root.classList.remove('is-live');
      clearInterval(tick);
      return wait(2400, signal);
    }).then(function (ok) {
      if (ok && !signal.stopped && signal.visible) return play(demo, signal);
    });
  }

  function stop(signal) {
    signal.stopped = true;
    signal.gen += 1;
    var pending = signal.timers.slice();
    signal.timers = [];
    pending.forEach(function (id) {
      clearTimeout(id);
      clearInterval(id);
    });
    signal.waiters.splice(0).forEach(function (resolve) { resolve(false); });
  }

  var demos = document.querySelectorAll('.flow-demo');
  if (!demos.length) return;

  if (!document.getElementById('flow-demo-sr')) {
    var style = document.createElement('style');
    style.id = 'flow-demo-sr';
    style.textContent = '.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}';
    document.head.appendChild(style);
  }

  Array.prototype.forEach.call(demos, function (root) {
    var demo = build(root);
    if (reduced) {
      showFinal(demo);
      return;
    }
    var signal = { stopped: true, visible: false, timers: [], waiters: [], gen: 0 };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!signal.visible) {
            signal.visible = true;
            signal.stopped = false;
            play(demo, signal);
          }
        } else if (signal.visible) {
          signal.visible = false;
          stop(signal);
          showFinal(demo);
        }
      });
    }, { threshold: 0.35 });
    observer.observe(root);
  });
})();
