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
html.minimal :is(.hero, .row, .tab-pane) { background: none; border: none; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; }
html.minimal .hero, html.minimal .hero div { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
html.minimal .hero :is(h1, p) { max-width: none; margin-left: auto; margin-right: auto; }
#welcome { width: min(520px, 92vw); max-width: none; padding: 0; overflow: hidden; border-radius: 22px; color: var(--fg); text-align: center; }
#welcome header { padding: 16px; border-bottom: 3px solid var(--accent); }
#welcome h2, #welcome p { margin: 0; }
#welcome .choices { display: grid; grid-template-columns: 1.2fr 1fr; gap: 14px; padding: 14px; }
#welcome button { min-height: 220px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  padding: 12px; border-radius: 18px; border: 3px solid var(--accent); background: var(--card-2); color: var(--fg); font: inherit; cursor: pointer; }
#welcome button img { max-width: 100%; max-height: 80px; }
html.minimal .greeting img { display: none !important; }
html.minimal .greeting { flex-direction: column; justify-content: center; text-align: center; gap: 0; }
.sidebar .side-foot { margin-top: 0; padding-top: 4px; }
#welcome button:hover { filter: brightness(1.08); transform: scale(1.02); }
html.minimal #fps, html.minimal #stats { background: none !important; padding: 0 !important; right: 6px !important;
  font-size: 10px !important; opacity: .75; text-shadow: 0 1px 2px #000 !important; }
html.minimal #fps { bottom: 34px !important; }
html.minimal #stats { bottom: 48px !important; }`;
  css.textContent += `
#ultra-settings, #ultra-friends, #ultra-list { display: none; }
html.ultra #ultra-friends:not([hidden]) { display: block; width: auto; margin: 0; }
html.ultra #ultra-list:not([hidden]) { display: block; position: fixed; top: 64px; right: 8px; z-index: 9999; width: 240px;
  max-height: 60vh; overflow: auto; padding: 8px 12px; background: #0a1528; border: 1px solid #17345f; border-radius: 12px; color: #e8f1ff; }
#ultra-list div { padding: 6px 0; }
#ultra-list button { display: block; width: 100%; padding: 8px; text-align: left; background: none; border: 0; border-radius: 8px; color: inherit; font: inherit; cursor: pointer; }
#ultra-list button:hover { background: #17345f; }
html.ultra { color-scheme: dark; --bg: #000; --bg-2: #050a14; --card: #0a1528; --card-2: #10223f; --fg: #e8f1ff;
  --muted: #8fa8cc; --line: #17345f; --accent: #1e6fe0; --accent-2: #1e6fe0; --grad: linear-gradient(#1e6fe0, #1e6fe0);
  --side: 0px; background: #000 !important; }
html.ultra *, html.ultra *::before, html.ultra *::after { box-shadow: none !important; text-shadow: none !important;
  animation: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
html.ultra body::before, html.ultra .thumb::after,
html.ultra :is(.sidebar, .scrim, .menu-toggle, .topnav, .hero, .greeting, .ultra-hide) { display: none !important; }
html.ultra :is(.content, #view) { margin-left: 0 !important; }
html.ultra :is(body, .app, .row, .tab-pane) { background: none !important; border-color: transparent !important; }
html.ultra .topbar { background: #000 !important; border-color: #17345f !important; }
html.ultra :is(dialog, .menu, .search, .btn, .nav-btn, .account-btn, #settings label, #settings summary) {
  background: #0a1528 !important; color: #e8f1ff !important; border-color: #17345f !important; }
html.ultra .btn.primary, html.ultra .play-btn.btn { background: #1e6fe0 !important; }
html.ultra #ultra-settings { display: block; width: auto; margin: 0; }
html.ultra #themes { display: none; }
#settings small { display: block; font-size: 10px; font-weight: 400; opacity: .7; }`;
  document.head.append(css);

  document.addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('dialog');
    box.id = 'settings';
    box.className = 'small-dialog';
    box.innerHTML = `<h2>Settings</h2>
      <details id="themes"><summary></summary><div></div></details>
      <label>Minimal UI <input type="checkbox" name="uiLook"></label>
      <label>Chromebook mode <input type="checkbox" name="chromebook"></label>
      <label>Crosshair <select name="cross"><option value="off">Off</option><option value="dot">Dot</option><option value="plus">Plus</option></select></label>
      <label>Crosshair color <input type="color" name="color"></label>
      <button class="btn" type="button" id="open-mods">Mods &amp; effects</button>
      <label>FPS counter <input type="checkbox" name="fps"></label>
      <details><summary>Advanced</summary>
        <label><span>Ultra minimal UI<br><small>only for Chromebooks!</small></span> <input type="checkbox" name="ultra"></label>
        <label>Memory &amp; freeze report <input type="checkbox" name="report"></label>
        <label>Game resolution (Chromebook mode) <select name="scale"><option value="">Auto</option><option value="1">100%</option><option value="0.85">85%</option><option value="0.75">75%</option><option value="0.65">65%</option><option value="0.5">50%</option></select></label>
        <button class="btn" type="button" id="reload">Reload to apply (rejoins the game)</button>
      </details>
      <button class="btn primary" type="button">Done</button>`;
    const cross = document.createElement('div');
    cross.id = 'crosshair';
    document.body.append(box, cross);
    const field = (n) => box.querySelector(`[name="${n}"]`);

    // Ultra minimal: the home page keeps only these three sections.
    function filterRows() {
      readFriends();
      const home = /^(#\/?(home)?)?$/.test(location.hash);
      for (const row of document.querySelectorAll('#view .row')) {
        const title = row.querySelector('.row-head')?.textContent || '';
        const loading = row.querySelector('.skel');
        row.classList.toggle('ultra-hide', home && !loading && !/recently|continue|favou?rite|recommend/i.test(title));
      }
    }
    // "N friends online" button, read from the (hidden) Friends row on Home.
    const online = document.createElement('button');
    online.type = 'button';
    online.id = 'ultra-friends';
    online.className = 'btn';
    online.hidden = true;
    const panel = document.createElement('div');
    panel.id = 'ultra-list';
    panel.hidden = true;
    online.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); panel.hidden = !panel.hidden; });
    document.addEventListener('click', (e) => { if (!panel.contains(e.target)) panel.hidden = true; });
    document.querySelector('.topbar')?.append(online);
    document.body.append(panel);

    function readFriends() {
      const all = [...document.querySelectorAll('#view .friend:is(.online, .playing, .studio, .offline)')];
      if (!all.length) return; // not on a page with friends: keep the last list
      const on = all.filter((f) => !f.classList.contains('offline'));
      online.hidden = false;
      const dot = document.createElement('i');
      dot.style.cssText = 'display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:' +
        (on.length ? '#22c55e' : '#6b7280');
      online.replaceChildren(dot, `${on.length} friend${on.length === 1 ? '' : 's'} online`);
      panel.replaceChildren(...(on.length ? on : [null]).map((f) => {
        const line = document.createElement(f ? 'button' : 'div');
        if (!f) { line.textContent = 'Nobody is online right now.'; return line; }
        const name = document.createElement('b');
        name.textContent = f.querySelector('.friend-name')?.textContent || 'Friend';
        const status = document.createElement('small');
        status.textContent = f.querySelector('.friend-status')?.textContent ||
          (f.classList.contains('playing') ? 'Playing a game' : 'Online');
        line.append(name, status);
        line.type = 'button';
        line.addEventListener('click', () => { panel.hidden = true; f.click(); }); // same as clicking them on Home
        return line;
      }));
    }

    const view = document.getElementById('view');
    if (view) new MutationObserver(filterRows).observe(view, { childList: true, subtree: true });
    window.addEventListener('hashchange', filterRows);

    // The sidebar is hidden in ultra minimal, so keep a way back into Settings.
    const gear = document.createElement('button');
    gear.type = 'button';
    gear.id = 'ultra-settings';
    gear.className = 'btn';
    gear.textContent = 'Settings';
    gear.addEventListener('click', () => open());
    document.querySelector('.topbar')?.append(gear);

    function apply() {
      root.classList.toggle('no-fps', !cfg.fps);
      const was = root.classList.contains('ultra');
      root.classList.toggle('ultra', !!cfg.ultra);
      if (cfg.ultra) root.classList.remove('neon', 'retro');
      else if (was) window.webbloxThemes?.set(window.webbloxThemes.get()); // bring the theme back
      filterRows();
      root.classList.toggle('minimal', !!cfg.uiLook);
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
      field('uiLook').checked = !!cfg.uiLook;
      field('color').value = cfg.color;
      field('fps').checked = cfg.fps;
      field('ultra').checked = !!cfg.ultra;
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
    if (cfg.uiLook === undefined && !/[?&](placeId|userId)=/.test(location.search)) {
      const hello = document.createElement('dialog');
      hello.id = 'welcome';
      hello.className = 'small-dialog';
      hello.innerHTML = `<header><h2>Welcome to WebBlox!</h2></header>
        <div class="choices">
          <button type="button" data-minimal="" aria-label="Full UI"><img src="data:image/png;base64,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" alt="Full"></button>
          <button type="button" data-minimal="1" aria-label="Minimal UI"><img src="data:image/png;base64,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" alt="Minimal"></button>
        </div>`;
      hello.addEventListener('click', (e) => {
        const pick = e.target.closest('button')?.dataset.minimal;
        if (pick === undefined) return;
        cfg.uiLook = pick === '1';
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
