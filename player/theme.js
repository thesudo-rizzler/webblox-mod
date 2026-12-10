// Theme setting: Regular (Frutiger Aero) or Neon.
(() => {
  const root = document.documentElement;
  const KEY = 'webblox-neon';
  const css = document.createElement('style');
  css.textContent = `
html.neon { color-scheme: dark; --bg: #07041a; --bg-2: #0e0930; --card: #120c35; --card-2: #1d1452;
  --line: #5b3df5; --fg: #f4f1ff; --muted: #b9b0f0; --accent: #ff2bd6; --accent-2: #00f0ff; --live: #39ff88;
  --grad: linear-gradient(135deg, #ff2bd6, #00f0ff); background: #07041a; }
.neon body::before { background: radial-gradient(60% 40% at 90% 0%, #ff2bd640, transparent),
  radial-gradient(60% 45% at 0% 100%, #00f0ff33, transparent); }
.neon :is(.topbar, .sidebar, .menu, dialog, .hero, .row, .tab-pane, .stat, .server, .person, .empty, .loading-error-panel) {
  background: #0e0930e6; border-color: #00f0ff; box-shadow: 0 0 10px #00f0ff66; }
.neon :is(.btn, .nav-btn, .account-btn, .search, .filter, .small-dialog input) {
  background: #160f45; color: var(--fg); border-color: #ff2bd6; box-shadow: 0 0 10px #ff2bd677; }
.neon .btn.primary, .neon .play-btn.btn { background: #b0008f; border-color: #ff8ae8; }
.neon :is(.sidebar a.active, .topnav a.active, .sidebar a:hover, .topnav a:hover) {
  background: #2a1670; color: #fff; box-shadow: 0 0 10px #ff2bd699; }
.neon .brand b { background: var(--grad); -webkit-background-clip: text; background-clip: text; }
.neon .row-head h2, .neon h1 { text-shadow: 0 0 8px #00f0ff; }
.neon .game-card .thumb { border-color: #00f0ff; }
.neon .credit { filter: drop-shadow(0 0 4px #ff2bd6) drop-shadow(0 0 8px #00f0ff); }
.neon #loading-overlay { background: #07041a; }
html.neon.chromebook { background: #07041a !important; }
.neon.chromebook :is(.topbar, .sidebar, .menu, dialog) { background: #0e0930 !important; }
html.retro { color-scheme: dark; --stud: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><rect x='5' y='5' width='14' height='14' rx='2' fill='white' fill-opacity='.08'/><path d='M5 6h13v13' fill='none' stroke='white' stroke-opacity='.4' stroke-width='2'/><path d='M6 5v13h13' fill='none' stroke='black' stroke-opacity='.4' stroke-width='2'/><rect x='29' y='5' width='14' height='14' rx='2' fill='black' fill-opacity='.08'/><path d='M29 6h13v13' fill='none' stroke='black' stroke-opacity='.4' stroke-width='2'/><path d='M30 5v13h13' fill='none' stroke='white' stroke-opacity='.4' stroke-width='2'/><rect x='5' y='29' width='14' height='14' rx='2' fill='black' fill-opacity='.08'/><path d='M5 30h13v13' fill='none' stroke='black' stroke-opacity='.4' stroke-width='2'/><path d='M6 29v13h13' fill='none' stroke='white' stroke-opacity='.4' stroke-width='2'/><rect x='29' y='29' width='14' height='14' rx='2' fill='white' fill-opacity='.08'/><path d='M29 30h13v13' fill='none' stroke='white' stroke-opacity='.4' stroke-width='2'/><path d='M30 29v13h13' fill='none' stroke='black' stroke-opacity='.4' stroke-width='2'/></svg>"); --fg: #fff; --muted: #eef4ff;
  --card: #0d5fb5; --card-2: #0a4a8f; --bg: #0d5fb5; --bg-2: #0a4a8f; --line: #06284d; --accent: #c4281c; --accent-2: #237a2b;
  --grad: linear-gradient(#c4281c, #c4281c); --live: #b6ffb0; --radius: 4px; background: var(--stud) #0d5fb5; }
.retro body::before { display: none; }
.retro :is(.topbar, #toolbar) { background: var(--stud) #c4281c; }
.retro :is(.sidebar, .hero) { background: var(--stud) #237a2b; }
.retro :is(.menu, dialog, .row, .tab-pane, .stat, .server, .person, .empty, .loading-error-panel) { background: var(--stud) #0a4a8f; }
.retro :is(.topbar, .sidebar, .hero, .menu, dialog, .row, .tab-pane, .stat, .server, .person) { border: 3px solid #06284d; border-radius: 4px; }
.retro :is(.btn, .nav-btn, .account-btn, #settings summary, #settings label) { background: var(--stud) #c4281c; color: #fff;
  border: 2px solid #4d0b07; border-radius: 4px; }
.retro :is(.btn.primary, .play-btn.btn, .sidebar a.active, .topnav a.active, .sidebar a:hover) { background: var(--stud) #237a2b; border-radius: 4px; color: #fff; }
.retro :is(.search, .filter, input, select) { background-color: #06284d; color: #fff; border-radius: 4px; }
.retro .brand b { color: #fff; background: none; -webkit-text-fill-color: #fff; }
.retro .game-card .thumb { border: 3px solid #fff; border-radius: 4px; }
.retro #loading-overlay { background: var(--stud) #0d5fb5; }
html.retro.chromebook { background: var(--stud) #0d5fb5 !important; }
.retro.chromebook .topbar { background: var(--stud) #c4281c !important; }
.retro.chromebook .sidebar { background: var(--stud) #237a2b !important; }
.retro.chromebook :is(dialog, .menu) { background: var(--stud) #0a4a8f !important; }
.retro body, .retro :is(button, input, select, summary, dialog) {
  font-family: 'Comic Sans MS', 'Comic Neue', Verdana, cursive !important; }
.retro #settings input[type="checkbox"]:checked {
  background: radial-gradient(circle at 33px 13px, #fff 10px, transparent 11px) #2fa83a; }
.retro :is(h1, h2, h3, label, summary, a, button) { text-shadow: 1px 1px 0 #000; }`;
  document.head.append(css);

  // 2000s-style font for Retro (Chromebooks don't have Comic Sans).
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.crossOrigin = 'anonymous';
  font.href = 'https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap';
  document.head.append(font);

  // To add a theme: add a line here, then add styles above starting with html.<id>
  const THEMES = { regular: 'Regular', neon: 'Neon', retro: 'Retro' };
  let current = 'regular';
  function set(id) {
    current = Object.hasOwn(THEMES, id) ? id : 'regular';
    for (const name in THEMES) root.classList.toggle(name, name === current);
    try { localStorage.setItem('webblox-theme', current); } catch {}
  }
  let saved = 'regular';
  try { saved = localStorage.getItem('webblox-theme') || (localStorage.getItem(KEY) === '1' ? 'neon' : 'regular'); } catch {}
  set(saved);
  window.webbloxThemes = { list: THEMES, set, get: () => current };
})();
