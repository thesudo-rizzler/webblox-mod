// How much of full resolution to draw in Chromebook mode, picked by RAM.
// navigator.deviceMemory is rounded by the browser and never reports above 8.
window.webbloxScale = (() => {
  let picked = 0;
  try { picked = Number(localStorage.getItem('webblox-scale')); } catch {} // Settings > Advanced
  if (picked >= 0.4 && picked <= 1) return picked;
  const ram = navigator.deviceMemory;
  const scale = !ram ? 0.75 : ram <= 4 ? 0.65 : ram >= 8 ? 0.85 : 0.75;
  console.log(`[webblox] RAM: ${ram ?? 'unknown'} GB, Chromebook scale: ${scale}`);
  return scale;
})();

// Chromebook mode: Ctrl+C turns heavy visual effects off and on.
(() => {
  const root = document.documentElement;
  const KEY = 'webblox-chromebook';
  const css = document.createElement('style');
  css.textContent = `
.chromebook *, .chromebook *::before, .chromebook *::after, .chromebook ::backdrop {
  backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
  box-shadow: none !important; text-shadow: none !important; filter: none !important;
  animation: none !important; transition: none !important; }
html.chromebook { background: #bfe8ff !important; }
.chromebook body::before, .chromebook .thumb::after, .chromebook #loading-background-image { display: none !important; }
.chromebook .topbar, .chromebook .sidebar, .chromebook dialog, .chromebook .menu { background: #eaf8ff !important; }
#cb-status { position: fixed; bottom: 8px; right: 8px; z-index: 9999; opacity: .85;
  padding: 4px 10px; border-radius: 999px; color: #fff; font: 600 12px system-ui; pointer-events: none; }
body:not(.playing) #cb-status { display: none; }`;
  document.head.append(css);

  try { root.classList.toggle('chromebook', localStorage.getItem(KEY) === '1'); } catch {}

  // The engine has its own resolution setting: ?renderScale= in the address.
  // It keeps the picture full screen and the mouse lined up. Read once at join.
  function setRenderScale(on) {
    const url = new URL(location.href);
    if (!url.searchParams.has('placeId') && !url.searchParams.has('userId')) return;
    if (on) url.searchParams.set('renderScale', window.webbloxScale);
    else url.searchParams.delete('renderScale');
    history.replaceState(null, '', url);
  }
  setRenderScale(root.classList.contains('chromebook'));

  // Always-visible label showing whether Chromebook mode is on.
  function showStatus() {
    let el = document.getElementById('cb-status');
    if (!el) { el = document.createElement('div'); el.id = 'cb-status'; document.body.append(el); }
    const on = root.classList.contains('chromebook');
    el.textContent = 'Chromebook mode: ' + (on ? 'ON' : 'OFF') + ' (Ctrl+C)';
    el.style.background = on ? '#16792b' : '#06304a';
    const option = document.querySelector('#cb-option span');
    if (option) option.textContent = 'Chromebook mode: ' + (on ? 'ON' : 'OFF');
  }

  // Menu option in the sidebar.
  function addMenuOption() {
    const sep = document.querySelector('#sidebar .side-sep');
    if (!sep) return;
    const link = document.createElement('a');
    link.href = '#';
    link.id = 'cb-option';
    link.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 5h14v11H5zM2 20h20"/></svg><span></span>';
    link.addEventListener('click', (e) => { e.preventDefault(); toggle(); });
    sep.before(link);
  }

  function toggle() {
    const on = root.classList.toggle('chromebook');
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {}
    setRenderScale(on); // reload the game to change resolution
    showStatus();
  }

  document.addEventListener('DOMContentLoaded', () => { addMenuOption(); showStatus(); });

  window.addEventListener('keydown', (e) => {
    if (!e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.repeat || e.code !== 'KeyC') return;
    // Leave normal copying alone
    const inGame = !document.getElementById('player')?.hidden;
    if (!inGame && (e.target.closest?.('input, textarea') || String(getSelection()))) return;
    toggle();
  }, true);
})();

// Tiny FPS counter, shown in-game.
(() => {
  const el = document.createElement('div');
  el.id = 'fps';
  el.style.cssText = 'position:fixed;right:8px;bottom:34px;z-index:9999;padding:2px 7px;border-radius:999px;' +
    'background:rgb(0 0 0 / .55);color:#7dff9b;font:600 11px system-ui;pointer-events:none';
  let frames = 0, last = performance.now();
  function tick(now) {
    frames++;
    if (now - last >= 1000) {
      const counted = window.webbloxFrames; // undefined if game frames can't be counted
      el.textContent = Math.round(((counted ?? frames) * 1000) / (now - last)) + (counted === undefined ? ' page FPS' : ' FPS');
      if (counted !== undefined) window.webbloxFrames = 0;
      el.hidden = !document.body.classList.contains('playing');
      frames = 0; last = now;
    }
    requestAnimationFrame(tick);
  }
  document.addEventListener('DOMContentLoaded', () => {
    el.hidden = true;
    document.body.append(el);
    requestAnimationFrame(tick);
  });
})();
