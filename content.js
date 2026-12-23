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
    svg.setAttribute('viewBox', '0 0 36 36');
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
    controls.insertBefore(btn, controls.firstChild);
  }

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
