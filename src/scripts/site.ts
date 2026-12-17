// The site's only script (budget: 5 kB gzip, BRIEF.md §4). Theme button, accessible tabs, platform-aware
// download button, synced workspace checkboxes, optional module switches, and the plain-file diff demo.
// No external requests, no cookies or device storage.

const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

// Theme: follows the system until pressed; the choice lasts for this page view only (nothing is stored).
const themeBtn = document.getElementById('theme-btn');
if (themeBtn) {
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQuery.matches);
  const show = () => {
    const dark = isDark();
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  show();
  darkQuery.addEventListener('change', show);
  themeBtn.addEventListener('click', () => {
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
      if (panel && on && focus !== null) panel.classList.add('rise');
    });
    if (focus) tab.focus();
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

// Hero workspace: keep Notes and Tasks checkboxes in sync.
const heroBoxes = [...document.querySelectorAll<HTMLInputElement>('.hero-cb')];
const heroCount = document.getElementById('hero-count');
const tasksCount = document.getElementById('tasks-count');
if (heroBoxes.length && heroCount && tasksCount) {
  const syncHero = (id: string | undefined, checked: boolean) => {
    heroBoxes.forEach((cb) => { if (cb.dataset.task === id) cb.checked = checked; });
    const done = [0, 1, 2].filter((k) => {
      const box = document.querySelector<HTMLInputElement>(`.hero-cb[data-task="${k}"]`);
      return Boolean(box?.checked);
    }).length;
    const label = `${done} of 3 tasks done`;
    heroCount.textContent = label;
    tasksCount.textContent = label;
  };
  heroBoxes.forEach((cb) => cb.addEventListener('change', () => syncHero(cb.dataset.task, cb.checked)));
}

// Section 2: interactive optional module switches.
const switches = [...document.querySelectorAll<HTMLElement>('[role="switch"][data-mod]')];
const modStatus = document.getElementById('mod-status');
if (switches.length && modStatus) {
  switches.forEach((sw) => {
    sw.addEventListener('click', () => {
      const next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(next));
      const active = switches.filter((s) => s.getAttribute('aria-checked') === 'true').map((s) => s.dataset.mod);
      modStatus.textContent = active.length
        ? `Active now: Notes & tasks, ${active.join(', ')}. Everything else stays hidden and loads nothing at start.`
        : 'Active now: Notes & tasks only. Off modules stay hidden from menus and load nothing at start.';
    });
  });
}

// Section 3: plain-file single-character diff demo.
const pfCb = document.getElementById('pf-cb') as HTMLInputElement | null;
const pfCh = document.getElementById('pf-ch');
const pfHint = document.getElementById('pf-hint');
const pfStatus = document.getElementById('pf-status');
if (pfCb && pfCh && pfHint && pfStatus) {
  pfCb.addEventListener('change', () => {
    pfCh.textContent = pfCb.checked ? 'x' : '\u00a0';
    pfCh.classList.add('changed');
    pfHint.textContent = 'Updated. Switch to "What saves to disk" to see the exact file change.';
    pfStatus.textContent = pfCb.checked
      ? 'Changed in River study.md: one character (space became x). Every other line stayed identical.'
      : 'Changed in River study.md: one character (x became space). Every other line stayed identical.';
  });
}
