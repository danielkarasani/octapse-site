// Site interactivity (budget: 5 kB gzip, BRIEF.md §4). No external requests, no cookies or device storage.

const root = document.documentElement;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const darkQ = window.matchMedia('(prefers-color-scheme: dark)');

// Theme switch (page view only)
const themeBtn = document.getElementById('theme-btn');
if (themeBtn) {
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQ.matches);
  const show = () => {
    const dark = isDark();
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  show();
  darkQ.addEventListener('change', show);
  themeBtn.addEventListener('click', () => { root.dataset.theme = isDark() ? 'light' : 'dark'; show(); });
}

// Generic WAI-ARIA tabs + #hash deep link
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
  const wanted = tabs.find((t) => t.dataset.key && `#${t.dataset.key}` === location.hash);
  if (wanted) select(wanted, null);
});

// OS-aware download buttons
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

// Hero Tab 1: sidebar notes, wikilinks, Preview / Plain .md switch, and synced task checkboxes
const winPath = document.getElementById('win-path');
const sideBtns = [...document.querySelectorAll<HTMLButtonElement>('.side-btn[data-note]')];
const notePanels = [...document.querySelectorAll<HTMLElement>('[data-note-panel]')];
const openNote = (id: string) => {
  sideBtns.forEach((b) => {
    const on = b.dataset.note === id;
    b.classList.toggle('active', on);
    if (on && winPath && b.dataset.path) winPath.textContent = b.dataset.path;
  });
  notePanels.forEach((p) => { p.hidden = p.dataset.notePanel !== id; });
};
sideBtns.forEach((b) => b.addEventListener('click', () => openNote(b.dataset.note || 'pid')));
document.querySelectorAll<HTMLElement>('[data-open-note]').forEach((b) =>
  b.addEventListener('click', () => openNote(b.dataset.openNote || 'pid'))
);
document.querySelectorAll<HTMLElement>('[data-open-tab]').forEach((b) =>
  b.addEventListener('click', () => document.getElementById(b.dataset.openTab || '')?.click())
);

const modeBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-note-mode]')];
modeBtns.forEach((b) => b.addEventListener('click', () => {
  const mode = b.dataset.noteMode || 'preview';
  modeBtns.forEach((m) => m.setAttribute('aria-pressed', String(m === b)));
  notePanels.forEach((p) => {
    p.querySelectorAll<HTMLElement>('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== mode; });
  });
}));

const heroBoxes = [...document.querySelectorAll<HTMLInputElement>('.hero-cb')];
const heroCount = document.getElementById('hero-count');
const tasksCount = document.getElementById('tasks-count');
const syncHero = (id: string | undefined, checked: boolean) => {
  heroBoxes.forEach((cb) => { if (cb.dataset.task === id) cb.checked = checked; });
  document.querySelectorAll<HTMLElement>(`[data-src-task="${id}"]`).forEach((el) => {
    el.textContent = checked ? 'x' : '\u00a0';
    el.classList.add('changed');
  });
  const count = (ids: string[]) => ids.filter((k) => document.querySelector<HTMLInputElement>(`.hero-cb[data-task="${k}"]`)?.checked).length;
  if (heroCount) heroCount.textContent = `${count(['0', '1', '2'])} of 3 tasks done`;
  if (tasksCount) tasksCount.textContent = `${count(['0', '1', '2', '3'])} of 4 tasks done`;
};
heroBoxes.forEach((cb) => cb.addEventListener('change', () => syncHero(cb.dataset.task, cb.checked)));

// Hero Tab 2: Day Queue selection, Focus Timer presets, Start/Pause, and Log session
const focusTaskEl = document.getElementById('ws-focus-task');
document.querySelectorAll<HTMLElement>('.q-item .q-btn').forEach((btn) => btn.addEventListener('click', () => {
  const row = btn.closest('.q-item') as HTMLElement | null;
  if (!row) return;
  document.querySelectorAll('.q-item').forEach((r) => r.classList.remove('now'));
  row.classList.add('now');
  if (focusTaskEl && row.dataset.qtitle) focusTaskEl.textContent = row.dataset.qtitle;
}));

const clock = document.getElementById('ws-clock');
const ring = document.getElementById('ws-ring');
const toggleBtn = document.getElementById('ws-toggle');
const modeLbl = document.getElementById('ws-mode-label');
const plannerPanel = document.getElementById('h-p2');
if (clock && ring && toggleBtn && modeLbl && plannerPanel) {
  let full = 25 * 60, left = 18 * 60 + 42, sw = false, running = false, timer = 0;
  const drawClock = () => {
    const mm = String(Math.floor(left / 60)).padStart(2, '0');
    const ss = String(left % 60).padStart(2, '0');
    clock.firstChild!.nodeValue = `${mm}:${ss}`;
    ring.style.strokeDashoffset = sw ? String(326.7 * (1 - ((left % 60) / 60))) : String(326.7 * (1 - left / full));
  };
  const stopTimer = () => { window.clearInterval(timer); timer = 0; running = false; toggleBtn.textContent = 'Start'; };
  const tick = () => {
    if (document.hidden || plannerPanel.hidden) return;
    if (sw) { left += 1; drawClock(); return; }
    if (left <= 0) { stopTimer(); return; }
    left -= 1;
    drawClock();
  };
  toggleBtn.addEventListener('click', () => {
    if (running) { stopTimer(); return; }
    running = true;
    toggleBtn.textContent = 'Pause';
    if (!calm.matches) timer = window.setInterval(tick, 1000);
  });
  const presetBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-preset]')];
  presetBtns.forEach((b) => b.addEventListener('click', () => {
    stopTimer();
    presetBtns.forEach((p) => p.setAttribute('aria-pressed', String(p === b)));
    const p = b.dataset.preset;
    sw = p === 'sw';
    full = p === '50' ? 50 * 60 : 25 * 60;
    left = sw ? 0 : full;
    modeLbl.textContent = sw ? 'Stopwatch' : 'Pomodoro';
    drawClock();
  }));
  document.getElementById('h-t1')?.parentElement?.addEventListener('tabchange', () => {
    if (plannerPanel.hidden && running) stopTimer();
  });
  const logBtn = document.getElementById('ws-log-btn');
  const wsLog = document.getElementById('ws-log');
  const dailyList = document.getElementById('daily-log-list');
  const dailyRaw = document.getElementById('daily-log-raw');
  let logged = 0;
  logBtn?.addEventListener('click', () => {
    logged += 1;
    const h = 10 + Math.floor((15 + logged * 25) / 60);
    const m1 = String((15 + (logged - 1) * 25) % 60).padStart(2, '0');
    const m2 = String((15 + logged * 25) % 60).padStart(2, '0');
    const task = (focusTaskEl?.textContent || 'Bench verification').slice(0, 34);
    const span = `${String(h).padStart(2, '0')}:${m1}\u2013${String(h).padStart(2, '0')}:${m2}`;
    if (wsLog) wsLog.textContent += `\n- ${span} Actuator: ${task}`;
    if (dailyList) {
      const li = document.createElement('li');
      li.innerHTML = `<code>${span}</code> Actuator: `;
      li.append(document.createTextNode(task));
      dailyList.appendChild(li);
    }
    if (dailyRaw) dailyRaw.textContent += `\n- ${span} Actuator: ${task}`;
  });
}

// Hero Tab 3: Engineering PID diagram toggles, Mind map nodes, Canvas cards
const skCanvas = document.getElementById('sk-canvas');
const skStatus = document.getElementById('sk-status');
const skCmp = document.getElementById('sk-cmp');
const skAnn = document.getElementById('sk-ann');
const skGrid = document.getElementById('sk-grid');
const flipPress = (el: HTMLElement | null) => {
  if (!el) return false;
  const next = el.getAttribute('aria-pressed') !== 'true';
  el.setAttribute('aria-pressed', String(next));
  return next;
};
skCmp?.addEventListener('click', () => {
  const on = flipPress(skCmp);
  skCanvas?.classList.toggle('show-cmp', on);
  if (skStatus) skStatus.textContent = on ? 'Comparing \u03b6 = 0.35 baseline vs \u03b6 = 0.70 (Mp 4.6%, ts 2.29 s)' : 'Showing baseline \u03b6 = 0.35';
});
skAnn?.addEventListener('click', () => skCanvas?.classList.toggle('no-ann', !flipPress(skAnn)));
skGrid?.addEventListener('click', () => skCanvas?.classList.toggle('no-grid', !flipPress(skGrid)));

const mmInfo = document.getElementById('mm-info');
document.querySelectorAll<HTMLElement>('[data-mm]').forEach((n) => n.addEventListener('click', () => {
  document.querySelectorAll('[data-mm]').forEach((x) => x.classList.remove('active'));
  n.classList.add('active');
  if (mmInfo && n.dataset.mm) mmInfo.textContent = n.dataset.mm;
}));
const cvInfo = document.getElementById('cv-info');
document.querySelectorAll<HTMLElement>('[data-cv]').forEach((c) => c.addEventListener('click', () => {
  document.querySelectorAll('[data-cv]').forEach((x) => x.classList.remove('active'));
  c.classList.add('active');
  if (cvInfo && c.dataset.cv) cvInfo.textContent = c.dataset.cv;
}));

// Section 2: Workspace module switches
const switches = [...document.querySelectorAll<HTMLElement>('[role="switch"][data-mod]')];
const modStatus = document.getElementById('mod-status');
if (switches.length && modStatus) {
  switches.forEach((sw) => sw.addEventListener('click', () => {
    sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true'));
    const active = switches.filter((s) => s.getAttribute('aria-checked') === 'true').map((s) => s.dataset.mod);
    modStatus.textContent = active.length
      ? `Active now: Notes & tasks, ${active.join(', ')}. Everything else stays hidden and loads nothing at start.`
      : 'Active now: Notes & tasks only. Off modules stay hidden from menus and load nothing at start.';
  }));
}

// Section 4: plain-file single-character diff demo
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
      ? 'Changed in PID-Tuning.md: one character (space became x). Every other line stayed identical.'
      : 'Changed in PID-Tuning.md: one character (x became space). Every other line stayed identical.';
  });
}

// FeatureTabs interactive previews: Ctrl+J hints, advancing Kanban, Graph nodes, Module toggles
document.querySelectorAll<HTMLElement>('[data-hint]').forEach((btn) => btn.addEventListener('click', () => {
  const box = btn.closest('.mini');
  box?.querySelectorAll('[data-hint]').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  const out = box?.querySelector('[data-hint-out]');
  if (out && btn.dataset.hint) out.textContent = btn.dataset.hint;
}));

const colOrder = ['next', 'doing', 'done'];
document.querySelectorAll<HTMLElement>('[data-kb]').forEach((card) => card.addEventListener('click', () => {
  const col = card.closest('[data-col]') as HTMLElement | null;
  const board = card.closest('.mini');
  if (!col || !board) return;
  const nextCol = colOrder[(colOrder.indexOf(col.dataset.col || 'next') + 1) % colOrder.length];
  const target = board.querySelector<HTMLElement>(`[data-col="${nextCol}"]`);
  if (!target) return;
  target.appendChild(card);
  card.classList.toggle('struck', nextCol === 'done');
  board.querySelectorAll<HTMLElement>('[data-col]').forEach((c) => {
    const cnt = c.querySelector('[data-col-count]');
    if (cnt) cnt.textContent = String(c.querySelectorAll('[data-kb]').length);
  });
  const out = board.querySelector('[data-kb-out]');
  if (out) out.textContent = `Moved "${card.textContent}" to #status/${nextCol}.`;
}));

const pickNode = (node: HTMLElement) => {
  const box = node.closest('.mini');
  const id = node.dataset.gnode || '';
  box?.querySelectorAll('[data-gnode]').forEach((n) => n.classList.toggle('active', n === node));
  box?.querySelectorAll<SVGElement>('[data-pair]').forEach((e) => {
    e.classList.toggle('on', (e.dataset.pair || '').split(',').includes(id));
  });
  const out = box?.querySelector('[data-graph-out]');
  if (out && node.dataset.ginfo) out.textContent = node.dataset.ginfo;
};
document.querySelectorAll<HTMLElement>('[data-gnode]').forEach((n) => {
  n.addEventListener('click', () => pickNode(n));
  n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickNode(n); } });
});

document.querySelectorAll<HTMLElement>('[data-ft-mod]').forEach((sw) => sw.addEventListener('click', () => {
  sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true'));
  const box = sw.closest('.mini');
  if (!box) return;
  const all = [...box.querySelectorAll<HTMLElement>('[data-ft-mod]')];
  const on = all.filter((x) => x.getAttribute('aria-checked') === 'true').map((x) => x.dataset.ftMod);
  const out = box.querySelector('[data-ft-mod-out]');
  if (out) out.textContent = on.length
    ? `Active: ${on.join(', ')} · ${all.length - on.length} off (0 index tables created).`
    : `All ${all.length} optional modules off · 0 index tables created.`;
}));
