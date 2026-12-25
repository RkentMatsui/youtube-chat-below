(() => {
  'use strict';

  const ROOT = document.documentElement;
  const CLASS = 'ycb-on';
  const CHAT = 'ytd-watch-flexy:not([hidden]) ytd-live-chat-frame#chat';

  let on = false;
  let ownsFullscreen = false;

  const hasChat = () => !!document.querySelector(CHAT);

  // youtube's own fullscreen targets a different element, don't fight it
  const foreignFullscreen = () =>
    !!document.fullscreenElement && document.fullscreenElement !== ROOT;

  function apply() {
    const active = on && hasChat() && !foreignFullscreen();
    if (ROOT.classList.contains(CLASS) === active) return;
    ROOT.classList.toggle(CLASS, active);
    if (active) window.scrollTo(0, 0);
    // player only re-measures itself on resize
    window.dispatchEvent(new Event('resize'));
  }

  function toggle() {
    if (!on && !hasChat()) return;
    on = !on;
    if (on) {
      if (!document.fullscreenElement) {
        ROOT.requestFullscreen().catch(() => {});
      }
    } else if (document.fullscreenElement === ROOT) {
      document.exitFullscreen().catch(() => {});
    }
    apply();
  }

  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement === ROOT) {
      ownsFullscreen = on;
    } else if (!document.fullscreenElement && ownsFullscreen) {
      // Esc
      ownsFullscreen = false;
      on = false;
    }
    apply();
  });

  document.addEventListener(
    'keydown',
    (e) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.code !== 'KeyC') return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      e.stopPropagation();
      toggle();
    },
    true
  );

  function ensureButton() {
    const controls = document.querySelector('#movie_player .ytp-right-controls');
    if (!controls || controls.querySelector('.ycb-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'ytp-button ycb-btn';
    btn.title = 'Chat below video (Alt+C)';
    btn.setAttribute('aria-label', 'Chat below video');
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('fill', 'none');
    // newer player groups its buttons in pills and sizes icons at a fixed 24px
    const pill = controls.querySelector('.ytp-right-controls-left');
    if (pill) {
      btn.classList.add('ycb-pill');
      svg.setAttribute('viewBox', '6 6 24 24');
      svg.setAttribute('width', '24');
      svg.setAttribute('height', '24');
    } else {
      svg.setAttribute('viewBox', '0 0 36 36');
    }
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', 'M9 8h18v9H9zM9 19h18v9H9zm3 3v1h12v-1zm0 2.5v1h8v-1z');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('fill-rule', 'evenodd');
    svg.appendChild(path);
    btn.appendChild(svg);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle();
    });
    const parent = pill || controls;
    parent.insertBefore(btn, parent.firstChild);
  }

  // --- draggable divider between video and chat ---

  const HEIGHT_KEY = 'ycb-video-h';
  const MIN_VIDEO = 120;
  const MIN_CHAT = 150;

  // stored as a share of the viewport height so it carries over between window sizes
  function setHeight(ratio) {
    ROOT.style.setProperty('--ycb-video-h', (ratio * 100).toFixed(2) + 'vh');
  }

  const saved = parseFloat(localStorage.getItem(HEIGHT_KEY));
  if (saved > 0 && saved < 1) setHeight(saved);

  const handle = document.createElement('div');
  handle.className = 'ycb-handle';
  handle.title = 'Drag to resize, double-click to reset';
  document.body.appendChild(handle);

  let dragging = false;
  let ratio = null;
  let queued = false;

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    handle.setPointerCapture(e.pointerId);
    ROOT.classList.add('ycb-dragging');
    e.preventDefault();
  });

  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const max = Math.max(MIN_VIDEO, window.innerHeight - MIN_CHAT);
    const px = Math.min(max, Math.max(MIN_VIDEO, e.clientY));
    ratio = px / window.innerHeight;
    setHeight(ratio);
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      window.dispatchEvent(new Event('resize'));
    });
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    ROOT.classList.remove('ycb-dragging');
    if (ratio !== null) localStorage.setItem(HEIGHT_KEY, ratio.toFixed(4));
    window.dispatchEvent(new Event('resize'));
  }
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);

  handle.addEventListener('dblclick', () => {
    ratio = null;
    localStorage.removeItem(HEIGHT_KEY);
    ROOT.style.removeProperty('--ycb-video-h');
    window.dispatchEvent(new Event('resize'));
  });

  // SPA navigation + late-rendered chat/controls
  document.addEventListener('yt-navigate-finish', () => {
    ensureButton();
    apply();
  });
  setInterval(() => {
    ensureButton();
    if (on) apply();
  }, 1500);
  ensureButton();
})();
