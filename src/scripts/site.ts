// The site's only script (budget: 5 kB, BRIEF.md §4). Theme button, accessible tabs, the platform-aware
// download button, and the two small moments of the home page's workspace. No requests, no storage.

const root = document.documentElement;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

// Theme: follows the system until pressed; the choice lasts for this page view only (nothing is stored).
const themeBtn = document.getElementById('theme-btn');
if (themeBtn) {
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQuery.matches);
  const show = () => themeBtn.setAttribute('aria-pressed', String(isDark()));
  show();
  darkQuery.addEventListener('change', show);
  themeBtn.addEventListener('click', () => {
    if (!calm.matches) {
      root.classList.add('theming');
      window.setTimeout(() => root.classList.remove('theming'), 400);
    }
    root.dataset.theme = isDark() ? 'light' : 'dark';
    show();
  });
}

// Tabs (WAI-ARIA pattern): click, arrow keys, Home and End. Without JavaScript every panel shows.
document.querySelectorAll<HTMLElement>('[role="tablist"]').forEach((list) => {
  const tabs = [...list.querySelectorAll<HTMLElement>('[role="tab"]')];
  const select = (tab: HTMLElement, focus: boolean | null) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') || '');
      if (panel) panel.hidden = !on;
      if (panel && on && focus !== null) panel.classList.add('rise'); // a soft entrance, only when the visitor switches
    });
    if (focus) tab.focus();
    list.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t, false));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const to = ({ ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 } as Record<string, number>)[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(tabs[to], true);
    });
  });
  // A link such as /features#tasks opens that tab.
  const wanted = tabs.find((t) => t.dataset.key && `#${t.dataset.key}` === location.hash);
  if (wanted) select(wanted, null);
});

// Download button: names the visitor's platform when Octapse is available for it; otherwise "Download".
const ua = navigator.userAgent;
const os = /Android/i.test(ua) ? 'android' : /iPhone|iPad|Macintosh/i.test(ua) ? 'apple'
  : /Windows/i.test(ua) ? 'windows' : /Linux|X11/i.test(ua) ? 'linux' : '';
const names: Record<string, string> = { android: 'Android', linux: 'Linux', windows: 'Windows' };
document.querySelectorAll<HTMLAnchorElement>('[data-dl]').forEach((b) => {
  if (os && names[os] && (b.dataset.dl || '').split(' ').includes(os)) {
    b.textContent = `Download for ${names[os]}`;
    b.href = `/download#${os}`;
  }
});
if (os) document.getElementById(os)?.classList.add('here');

// Workspace, note tab: ticking the task changes one character in the file.
const task = document.getElementById('ws-task') as HTMLInputElement | null;
if (task) {
  const ch = document.getElementById('ws-ch')!;
  const line = document.getElementById('ws-line')!;
  const diff = document.getElementById('ws-diff')!;
  let fade = 0;
  task.addEventListener('change', () => {
    ch.textContent = task.checked ? 'x' : '\u00a0';
    ch.classList.add('flip');
    line.classList.add('hit');
    diff.innerHTML = `Changed in the file: <b>one character</b> on line 8, ${task.checked ? 'a space became x' : 'x became a space'}.`;
    // The highlight fades after a moment; with reduced motion it stays, still, until the next tick.
    window.clearTimeout(fade);
    if (!calm.matches) fade = window.setTimeout(() => { ch.classList.remove('flip'); line.classList.remove('hit'); }, 1800);
  });
}

// Workspace, planner tab: the focus timer runs only while the tab shows and motion is allowed (no idle wake-ups).
const clock = document.getElementById('ws-clock');
const ring = document.getElementById('ws-ring');
const planner = document.getElementById('ws-p2');
if (clock && ring && planner) {
  const full = 25 * 60;
  let left = 18 * 60 + 42;
  let timer = 0;
  const tick = () => {
    if (document.hidden || left <= 0) return;
    left -= 1;
    clock.firstChild!.nodeValue = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    ring.style.strokeDashoffset = String(326.7 * (1 - left / full));
  };
  planner.parentElement?.previousElementSibling?.addEventListener('tabchange', () => {
    window.clearInterval(timer);
    timer = !planner.hidden && !calm.matches ? window.setInterval(tick, 1000) : 0;
  });
}
