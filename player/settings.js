// Settings window: theme, Chromebook mode, crosshair, motion blur, FPS. Open with Ctrl+M.
(() => {
  if (window.webbloxSettingsLoaded) return; // never add Settings twice
  window.webbloxSettingsLoaded = true;
  const root = document.documentElement;
  const KEY = 'webblox-settings';
  const cfg = { cross: 'off', color: '#00ff88', blur: false, fps: true };
  try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY))); } catch {}

  const css = document.createElement('style');
  css.textContent = `
#cb-option { display: none !important; }
.no-fps #fps { display: none !important; }
#crosshair { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 9998; pointer-events: none; }
body:not(.playing) #crosshair { display: none; }
#settings { width: min(460px, 92vw); max-width: none; padding: 24px; border-radius: 24px; color: var(--fg); }
#settings h2 { margin: 0 0 16px; font-size: 24px; text-align: center; }
#settings label { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin: 8px 0;
  padding: 12px 16px; min-height: 52px; box-sizing: border-box; font-size: 16px; font-weight: 600;
  border-radius: 14px; border: 1px solid rgb(0 120 212 / .25); background: rgb(0 140 230 / .08); cursor: pointer; }
#settings label:hover { background: rgb(0 140 230 / .18); }
#settings input[type="checkbox"] { appearance: none; flex: none; width: 46px; height: 26px; margin: 0; padding: 0;
  border: 0; border-radius: 999px; cursor: pointer;
  background: radial-gradient(circle at 13px 13px, #fff 10px, transparent 11px) #8a9bab; }
#settings input[type="checkbox"]:checked {
  background: radial-gradient(circle at 33px 13px, #fff 10px, transparent 11px) var(--accent); }
#settings select { font: inherit; padding: 6px 12px; border-radius: 10px; border: 1px solid var(--accent);
  background: var(--card-2); color: var(--fg); }
#settings input[type="color"] { width: 52px; height: 30px; padding: 2px; border-radius: 10px;
  border: 1px solid var(--accent); background: var(--card-2); box-shadow: none; cursor: pointer; }
#settings summary { padding: 14px 16px; font-weight: 600; border-radius: 14px; cursor: pointer;
  border: 1px solid rgb(0 120 212 / .25); background: rgb(0 140 230 / .08); }
#settings #themes div button { margin-top: 6px; text-align: left; }
#settings button { display: block; width: 100%; margin-top: 16px; padding: 12px; font-size: 16px; }`;
  css.textContent += `
html.minimal :is(.hero img, .hero .avatar, .side-me img, .account-btn img) { display: none !important; }
html.minimal .hero, html.minimal .hero div { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
html.minimal .hero :is(h1, p) { max-width: none; margin-left: auto; margin-right: auto; }
#welcome { width: min(520px, 92vw); max-width: none; padding: 0; overflow: hidden; border-radius: 22px; color: var(--fg); text-align: center; }
#welcome header { padding: 16px; border-bottom: 3px solid var(--accent); }
#welcome h2, #welcome p { margin: 0; }
#welcome .choices { display: grid; grid-template-columns: 1.2fr 1fr; gap: 14px; padding: 14px; }
#welcome button { min-height: 220px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  padding: 12px; border-radius: 18px; border: 3px solid var(--accent); background: var(--card-2); color: var(--fg); font: inherit; cursor: pointer; }
#welcome button:hover { filter: brightness(1.08); transform: scale(1.02); }
html.minimal #fps, html.minimal #stats { background: none !important; padding: 0 !important; right: 6px !important;
  font-size: 10px !important; opacity: .75; text-shadow: 0 1px 2px #000 !important; }
html.minimal #fps { bottom: 34px !important; }
html.minimal #stats { bottom: 48px !important; }`;
  document.head.append(css);

  document.addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('dialog');
    box.id = 'settings';
    box.className = 'small-dialog';
    box.innerHTML = `<h2>Settings</h2>
      <details id="themes"><summary></summary><div></div></details>
      <label>Minimal UI <input type="checkbox" name="minimal"></label>
      <label>Chromebook mode <input type="checkbox" name="chromebook"></label>
      <label>Crosshair <select name="cross"><option value="off">Off</option><option value="dot">Dot</option><option value="plus">Plus</option></select></label>
      <label>Crosshair color <input type="color" name="color"></label>
      <button class="btn" type="button" id="open-mods">Mods &amp; effects</button>
      <label>FPS counter <input type="checkbox" name="fps"></label>
      <details><summary>Advanced</summary>
        <label>Memory &amp; freeze report <input type="checkbox" name="report"></label>
        <label>Game resolution (Chromebook mode) <select name="scale"><option value="">Auto</option><option value="1">100%</option><option value="0.85">85%</option><option value="0.75">75%</option><option value="0.65">65%</option><option value="0.5">50%</option></select></label>
        <button class="btn" type="button" id="reload">Reload to apply (rejoins the game)</button>
      </details>
      <button class="btn primary" type="button">Done</button>`;
    const cross = document.createElement('div');
    cross.id = 'crosshair';
    document.body.append(box, cross);
    const field = (n) => box.querySelector(`[name="${n}"]`);

    function apply() {
      root.classList.toggle('no-fps', !cfg.fps);
      root.classList.toggle('minimal', !!cfg.simpleUi);
      const c = cfg.color;
      cross.innerHTML = cfg.cross === 'off' ? '' : `<svg width="24" height="24" viewBox="0 0 24 24" stroke="${c}" stroke-width="2">${
        cfg.cross === 'dot' ? `<circle cx="12" cy="12" r="3" fill="${c}"/>` : '<path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>'}</svg>`;
      try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch {}
    }

    function showThemes() {
      const { list, set, get } = window.webbloxThemes;
      box.querySelector('#themes summary').textContent = 'Theme: ' + list[get()];
      box.querySelector('#themes div').replaceChildren(...Object.entries(list).map(([id, name]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn';
        b.textContent = (id === get() ? '✓ ' : '') + name;
        b.addEventListener('click', () => { set(id); box.querySelector('#themes').open = false; showThemes(); });
        return b;
      }));
    }

    function open() {
      document.exitPointerLock?.();
      box.querySelector('#themes').open = false;
      showThemes();
      field('chromebook').checked = root.classList.contains('chromebook');
      field('cross').value = cfg.cross;
      field('minimal').checked = !!cfg.simpleUi;
      field('color').value = cfg.color;
      field('fps').checked = cfg.fps;
      field('report').checked = !!cfg.report;
      try { field('scale').value = localStorage.getItem('webblox-scale') || ''; } catch {}
      box.showModal();
    }

    box.addEventListener('input', (e) => {
      const el = e.target;
      if (el.name === 'chromebook') document.getElementById('cb-option')?.click();
      else if (el.name === 'scale') { try { localStorage.setItem('webblox-scale', el.value); } catch {} }
      else { cfg[el.name] = el.type === 'checkbox' ? el.checked : el.value; apply(); }
    });
    box.querySelector('#open-mods').addEventListener('click', () => { box.close(); window.openMods?.(); });
    box.querySelector('.primary').addEventListener('click', () => box.close());

    const sep = document.querySelector('#sidebar .side-sep');
    if (sep) {
      const link = document.createElement('a');
      link.href = '#';
      link.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 17h16M9 4v6M15 14v6"/></svg>Settings';
      link.addEventListener('click', (e) => { e.preventDefault(); open(); });
      sep.before(link);
    }

    window.addEventListener('keydown', (e) => {
      if (!e.ctrlKey || e.shiftKey || e.altKey || e.repeat || e.code !== 'KeyM') return;
      e.preventDefault();
      box.open ? box.close() : open();
    }, true);

    box.querySelector('#reload').addEventListener('click', () => location.reload());

    // Minimal stats panel, plus a log of long freezes.
    const hud = document.createElement('div');
    hud.id = 'stats';
    hud.style.cssText = 'position:fixed;right:8px;bottom:58px;z-index:9999;padding:4px 9px;border-radius:8px;' +
      'background:rgb(0 0 0 / .55);color:#fff;font:500 11px system-ui;pointer-events:none;white-space:pre';
    document.body.append(hud);
    let last = performance.now(), worst = 0, freeze = 'none', memory = '…', asking = false, ticks = 0, hiddenSince = false;
    document.addEventListener('visibilitychange', () => (hiddenSince = true));
    requestAnimationFrame(function frame(now) {
      const gap = now - last;
      last = now;
      if (hiddenSince || document.hidden) hiddenSince = false; // switching tabs isn't a freeze
      else {
        worst = Math.max(worst, gap);
        if (cfg.report && gap > 1000) { freeze = (gap / 1000).toFixed(1) + ' s'; console.warn('[webblox] froze for ' + freeze); }
      }
      requestAnimationFrame(frame);
    });
    setInterval(() => {
      const show = cfg.report && document.body.classList.contains('playing');
      hud.hidden = !show;
      if (show && !asking && ticks++ % 20 === 0 && performance.measureUserAgentSpecificMemory) {
        asking = true;
        performance.measureUserAgentSpecificMemory()
          .then((m) => (memory = (m.bytes / 1e9).toFixed(2) + ' GB'), () => (memory = 'n/a'))
          .finally(() => (asking = false));
      }
      hud.textContent = [memory === '…' ? '' : memory, `${Math.round(worst)} ms`, freeze === 'none' ? '' : `freeze ${freeze}`].filter(Boolean).join(' · ');
      worst = 0;
    }, 1000);

    apply();

    // First visit: ask which look they want.
    if (cfg.simpleUi === undefined && !/[?&](placeId|userId)=/.test(location.search)) {
      const hello = document.createElement('dialog');
      hello.id = 'welcome';
      hello.className = 'small-dialog';
      hello.innerHTML = `<header><h2>Welcome to WebBlox!</h2><p>Pick a look. You can change it later in Settings.</p></header>
        <div class="choices">
          <button type="button" data-minimal=""><b>Full UI</b><span>Shows your picture and profile</span></button>
          <button type="button" data-minimal="1"><b>Minimal UI</b><span>Just your name, centered</span></button>
        </div>`;
      hello.addEventListener('click', (e) => {
        const pick = e.target.closest('button')?.dataset.minimal;
        if (pick === undefined) return;
        cfg.simpleUi = pick === '1';
        apply();
        hello.close();
      });
      document.body.append(hello);
      hello.showModal();
    }
  });
})();

// Freeze report: after the page stalls for over a second, log which script was busy.
const reportOn = () => {
  try { return !!JSON.parse(localStorage.getItem('webblox-settings'))?.report; } catch { return false; }
};
try {
  new PerformanceObserver((list) => {
    for (const f of list.getEntries()) {
      if (f.duration < 1000 || !reportOn()) continue;
      const who = (f.scripts || []).map((s) => `${(s.sourceURL || 'unknown').split('/').pop()} ${s.sourceFunctionName} ${Math.round(s.duration)}ms`);
      console.warn(`[webblox] FREEZE ${(f.duration / 1000).toFixed(1)}s: ${who.join(', ') || 'no script named'}`);
    }
  }).observe({ type: 'long-animation-frame' });
} catch {}
