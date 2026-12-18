// Site interactivity (budget: <= 5 kB gzip, BRIEF.md §4). Zero external requests, cookies, or storage.

const doc = document;
const root = doc.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const darkQ = matchMedia('(prefers-color-scheme: dark)');
const byId = (s: string) => doc.getElementById(s);
const all = (s: string, r: ParentNode = doc) => [...r.querySelectorAll<HTMLElement>(s)];
const flip = (el: Element | null, attr = 'aria-pressed') => {
  if (!el) return false;
  const v = el.getAttribute(attr) !== 'true';
  el.setAttribute(attr, String(v));
  return v;
};
const pressGrp = (els: HTMLElement[], active: Element) => els.forEach((x) => x.setAttribute('aria-pressed', String(x === active)));
const pickCls = (sel: string, outId: string, key: string) => {
  const out = byId(outId);
  all(sel).forEach((el) => el.addEventListener('click', () => {
    all(sel).forEach((x) => x.classList.toggle('active', x === el));
    if (out && el.dataset[key]) out.textContent = el.dataset[key]!;
  }));
};

// Theme toggle (page view only + smooth .theming transition)
const themeBtn = byId('theme-btn');
if (themeBtn) {
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQ.matches);
  const show = () => {
    const d = isDark();
    themeBtn.setAttribute('aria-pressed', String(d));
    themeBtn.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme');
  };
  show();
  darkQ.addEventListener('change', show);
  themeBtn.addEventListener('click', () => {
    if (!calm.matches) { root.classList.add('theming'); setTimeout(() => root.classList.remove('theming'), 400); }
    root.dataset.theme = isDark() ? 'light' : 'dark';
    show();
  });
}

// Generic WAI-ARIA tabs + #hash deep links
all('[role="tablist"]').forEach((list) => {
  const tabs = all('[role="tab"]', list);
  const select = (tab: HTMLElement, focus: boolean | null) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = byId(t.getAttribute('aria-controls') || '');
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
      if (to !== undefined) { e.preventDefault(); select(tabs[to], true); }
    });
  });
  const wanted = tabs.find((t) => t.dataset.key && `#${t.dataset.key}` === location.hash);
  if (wanted) select(wanted, null);
});

// OS-aware download buttons
const ua = navigator.userAgent;
const os = /Android/i.test(ua) ? 'android' : /iPhone|iPad|Macintosh/i.test(ua) ? 'apple'
  : /Windows/i.test(ua) ? 'windows' : /Linux|X11/i.test(ua) ? 'linux' : '';
const osNames: Record<string, string> = { android: 'Android', linux: 'Linux', windows: 'Windows' };
all('[data-dl]').forEach((b) => {
  if (os && osNames[os] && (b.dataset.dl || '').split(' ').includes(os)) {
    b.textContent = `Download for ${osNames[os]}`;
    (b as HTMLAnchorElement).href = `/download#${os}`;
  }
});
if (os) byId(os)?.classList.add('here');

// Hero Tab 1: folder filter, notes switcher, formatting actions, Preview/Source, task sync & live diff
const winPath = byId('win-path'), winEd = byId('win-editor');
const sideBtns = all('.side-btn[data-note]'), sideGroups = all('.side-group[data-group]'), notePanels = all('[data-note-panel]');
const openNote = (n: string) => {
  sideBtns.forEach((b) => {
    const on = b.dataset.note === n;
    b.classList.toggle('active', on);
    if (on && winPath && b.dataset.path) winPath.textContent = b.dataset.path;
  });
  notePanels.forEach((p) => { p.hidden = p.dataset.notePanel !== n; });
};
sideBtns.forEach((b) => b.addEventListener('click', () => openNote(b.dataset.note || 'weekly')));

const sideFilter = byId('side-filter') as HTMLInputElement | null, sideEmpty = byId('side-empty');
sideFilter?.addEventListener('input', () => {
  const q = sideFilter.value.trim().toLowerCase();
  let shown = 0;
  sideBtns.forEach((b) => {
    const m = !q || `${b.textContent} ${b.dataset.search || ''}`.toLowerCase().includes(q);
    b.hidden = !m;
    if (m) shown += 1;
  });
  sideGroups.forEach((g) => {
    let nxt = g.nextElementSibling as HTMLElement | null, vis = false;
    while (nxt && !nxt.classList.contains('side-group') && !nxt.classList.contains('side-empty')) {
      if (nxt.classList.contains('side-btn') && !nxt.hidden) vis = true;
      nxt = nxt.nextElementSibling as HTMLElement | null;
    }
    g.hidden = !vis;
  });
  if (sideEmpty) sideEmpty.hidden = shown > 0;
});

all('[data-open-tab],[data-open-note],[data-open-subtab],[data-open-diag]').forEach((b) => b.addEventListener('click', () => {
  ['openTab', 'openSubtab', 'openDiag'].forEach((k) => { if (b.dataset[k]) byId(b.dataset[k]!)?.click(); });
  if (b.dataset.openNote) openNote(b.dataset.openNote);
  if (b.dataset.scroll) byId(b.dataset.scroll)?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
}));

const modeBtns = all('[data-note-mode]');
modeBtns.forEach((b) => b.addEventListener('click', () => {
  pressGrp(modeBtns, b);
  notePanels.forEach((p) => all('[data-view]', p).forEach((v) => { v.hidden = v.dataset.view !== b.dataset.noteMode; }));
}));

const heroBoxes = all('.hero-cb') as HTMLInputElement[];
const heroCount = byId('hero-count'), tasksCount = byId('tasks-count'), extraTask = byId('ws-extra-task');
const hDiffCh = byId('hero-diff-ch'), hDiffMsg = byId('hero-diff-msg');
const updateCounts = () => {
  const nIds = extraTask && !extraTask.hidden ? ['0', '1', '2', '4'] : ['0', '1', '2'];
  const cnt = (ids: string[]) => ids.filter((k) => (doc.querySelector(`.hero-cb[data-task="${k}"]`) as HTMLInputElement | null)?.checked).length;
  if (heroCount) heroCount.textContent = `${cnt(nIds)} of ${nIds.length} tasks done`;
  if (tasksCount) tasksCount.textContent = `${cnt(['0', '1', '2', '3'])} of 4 tasks done`;
};
heroBoxes.forEach((cb) => cb.addEventListener('change', () => {
  const t = cb.dataset.task;
  heroBoxes.forEach((x) => { if (x.dataset.task === t) x.checked = cb.checked; });
  all(`[data-src-task="${t}"]`).forEach((el) => { el.textContent = cb.checked ? 'x' : '\u00a0'; el.classList.add('changed'); });
  if (t === '1' && hDiffCh && hDiffMsg) {
    hDiffCh.textContent = cb.checked ? 'x' : '\u00a0';
    hDiffCh.classList.add('changed');
    hDiffMsg.textContent = `Updated line: ${cb.checked ? 'space became x' : 'x became space'} — rest untouched.`;
  }
  updateCounts();
}));
all('[data-act]').forEach((b) => b.addEventListener('click', () => {
  const on = flip(b), act = b.dataset.act;
  if (act === 'task' && extraTask) { openNote('weekly'); extraTask.hidden = !on; updateCounts(); }
  if (act === 'callout') winEd?.classList.toggle('show-callout', on);
  if (act === 'math') winEd?.classList.toggle('hl-math', on);
}));

// Hero Tab 2: Day Queue focus/reorder, Timer, Reset, Heatmap & Time log
const focusTask = byId('ws-focus-task'), qList = byId('q-list');
all('.q-item .q-btn').forEach((b) => b.addEventListener('click', () => {
  const r = b.closest('.q-item') as HTMLElement | null;
  if (!r) return;
  all('.q-item').forEach((x) => x.classList.toggle('now', x === r));
  if (focusTask && r.dataset.qtitle) focusTask.textContent = r.dataset.qtitle;
}));
all('[data-qmove]').forEach((b) => b.addEventListener('click', () => {
  const r = b.closest('.q-item');
  if (r && qList) b.dataset.qmove === '-1' ? r.previousElementSibling && qList.insertBefore(r, r.previousElementSibling)
    : r.nextElementSibling && qList.insertBefore(r.nextElementSibling, r);
}));

const clock = byId('ws-clock'), ring = byId('ws-ring'), togBtn = byId('ws-toggle'), modeLbl = byId('ws-mode-label'), p2 = byId('h-p2');
if (clock && ring && togBtn && modeLbl && p2) {
  let full = 1500, left = 1122, sw = false, run = false, tm = 0, logged = 0;
  const draw = () => {
    clock.firstChild!.nodeValue = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    ring.style.strokeDashoffset = String(326.7 * (1 - (sw ? (left % 60) / 60 : left / full)));
  };
  const stop = () => { clearInterval(tm); tm = 0; run = false; togBtn.textContent = 'Start'; };
  const tick = () => { if (!doc.hidden && !p2.hidden) { left = sw ? left + 1 : Math.max(0, left - 1); draw(); if (!sw && left <= 0) stop(); } };
  togBtn.addEventListener('click', () => {
    if (run) { stop(); return; }
    run = true; togBtn.textContent = 'Pause';
    if (!calm.matches) tm = setInterval(tick, 1000);
  });
  byId('ws-reset')?.addEventListener('click', () => { stop(); left = sw ? 0 : full; draw(); });
  const pBtns = all('[data-preset]');
  pBtns.forEach((b) => b.addEventListener('click', () => {
    stop(); pressGrp(pBtns, b);
    const p = b.dataset.preset;
    sw = p === 'sw'; full = p === '90' ? 5400 : p === '50' ? 3000 : 1500; left = sw ? 0 : full;
    modeLbl.textContent = sw ? 'Stopwatch' : 'Pomodoro'; draw();
  }));
  byId('h-t1')?.parentElement?.addEventListener('tabchange', () => { if (p2.hidden && run) stop(); });

  const wsLog = byId('ws-log'), dList = byId('daily-log-list'), dRaw = byId('daily-log-raw');
  const hToday = byId('ws-heat-today'), hOut = byId('ws-heat-out');
  all('.heat-cell').forEach((c) => c.addEventListener('click', () => {
    if (hOut) hOut.textContent = `${c.dataset.day}: ${c.dataset.mins}m logged · calm pace`;
  }));
  byId('ws-log-btn')?.addEventListener('click', () => {
    logged += 1;
    const m0 = 15 + (logged - 1) * 25, m1 = 15 + logged * 25;
    const fmt = (m: number) => `${String(10 + Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const span = `${fmt(m0)}\u2013${fmt(m1)}`, task = (focusTask?.textContent || 'Focus session').slice(0, 34);
    const line = `\n- ${span} Note: ${task}`;
    if (wsLog) wsLog.textContent += line;
    if (dList) { const li = doc.createElement('li'); li.innerHTML = `<code>${span}</code> Note: `; li.append(doc.createTextNode(task)); dList.appendChild(li); }
    if (dRaw) dRaw.textContent += line;
    if (hToday && hOut) {
      const mins = Number(hToday.dataset.mins || 85) + 25;
      hToday.dataset.mins = String(mins);
      hToday.classList.remove('lvl-0', 'lvl-1', 'lvl-2', 'lvl-3');
      hToday.classList.add(mins >= 90 ? 'lvl-3' : 'lvl-2');
      hOut.textContent = `Thu (today): ${mins}m logged · calm pace`;
    }
  });
}

// Hero Tab 3: Multi-domain diagrams, Mind map, Canvas
const dStage = byId('diag-stage'), dCmp = byId('diag-cmp'), dFile = byId('diag-file'), dStatus = byId('diag-status');
const diagSeg = doc.querySelector<HTMLElement>('.domain-seg');
const syncDiag = () => {
  const t = diagSeg?.querySelector<HTMLElement>('[aria-selected="true"]');
  if (!t) return;
  if (dCmp && t.dataset.cmpLabel) dCmp.textContent = t.dataset.cmpLabel;
  if (dFile && t.dataset.file) dFile.textContent = t.dataset.file;
  if (dStatus) dStatus.textContent = (dCmp?.getAttribute('aria-pressed') === 'true' ? t.dataset.stCmp : t.dataset.stBase) || '';
};
diagSeg?.addEventListener('tabchange', syncDiag);
dCmp?.addEventListener('click', () => { dStage?.classList.toggle('show-cmp', flip(dCmp)); syncDiag(); });
byId('diag-ann')?.addEventListener('click', (e) => dStage?.classList.toggle('no-ann', !flip(e.currentTarget as Element)));
byId('diag-grid')?.addEventListener('click', (e) => dStage?.classList.toggle('no-grid', !flip(e.currentTarget as Element)));

const mmInfo = byId('mm-info'), mmTree = byId('mm-tree'), mmBtns = all('[data-mm-set]');
mmBtns.forEach((b) => b.addEventListener('click', () => {
  pressGrp(mmBtns, b);
  const parts = (b.dataset.mmSet || '').split('|');
  ['mm-root', 'mm-b1', 'mm-b2', 'mm-b3'].forEach((id, i) => { const el = byId(id); if (el && parts[i]) el.textContent = parts[i]; });
  if (mmInfo && parts[4]) mmInfo.textContent = parts[4];
}));
byId('mm-fold')?.addEventListener('click', (e) => {
  const btn = e.currentTarget as HTMLElement, on = flip(btn);
  mmTree?.classList.toggle('collapsed', on);
  btn.textContent = on ? 'Expand branches' : 'Collapse branches';
});
pickCls('[data-mm]', 'mm-info', 'mm');
pickCls('[data-cv]', 'cv-info', 'cv');
const cvFilters = all('[data-cv-filter]');
cvFilters.forEach((b) => b.addEventListener('click', () => {
  pressGrp(cvFilters, b);
  const f = b.dataset.cvFilter || 'all';
  all('.cv-card').forEach((c) => c.classList.toggle('is-dim', f !== 'all' && c.dataset.cvType !== f));
}));

// Section 2: Module switches + live sidebar preview
const switches = all('[role="switch"][data-mod]'), modStatus = byId('mod-status');
if (switches.length && modStatus) {
  switches.forEach((sw) => sw.addEventListener('click', () => {
    const on = flip(sw, 'aria-checked');
    const pill = doc.querySelector<HTMLElement>(`[data-mp="${sw.dataset.mod}"]`);
    if (pill) pill.hidden = !on;
    const active = switches.filter((s) => s.getAttribute('aria-checked') === 'true').map((s) => s.dataset.mod);
    modStatus.textContent = active.length
      ? `Active now: Notes & tasks, ${active.join(', ')}. Rest stays hidden.`
      : 'Active now: Notes & tasks only. Off modules stay hidden from menus and load nothing at start.';
  }));
}

// Section 4: Plain-file checkbox & due-date diff
const pfCb = byId('pf-cb') as HTMLInputElement | null, pfCh = byId('pf-ch');
const pfDueBtn = byId('pf-due-btn'), pfDue = byId('pf-due'), pfStatus = byId('pf-status');
const syncPf = () => { if (pfStatus) pfStatus.textContent = `Weekly-Plan.md line 5: [${pfCb?.checked ? 'x' : ' '}] @due(${pfDue?.textContent}). Other lines untouched.`; };
pfCb?.addEventListener('change', () => { if (pfCh) { pfCh.textContent = pfCb.checked ? 'x' : '\u00a0'; pfCh.classList.add('changed'); } syncPf(); });
pfDueBtn?.addEventListener('click', () => {
  const fri = flip(pfDueBtn); pfDueBtn.textContent = fri ? 'Fri' : 'Today';
  if (pfDue) { pfDue.textContent = fri ? '2026-12-19' : '2026-12-17'; pfDue.classList.add('changed'); }
  syncPf();
});

// FeatureTabs interactive widgets
all('[data-ft-read]').forEach((b) => b.addEventListener('click', () => {
  const box = b.closest('.mini')!, ro = b.dataset.ftRead === 'read';
  box.classList.toggle('is-read', ro);
  pressGrp(all('[data-ft-read]', box), b);
  const out = box.querySelector('[data-hint-out]');
  if (out) out.textContent = ro ? 'Reading View active: links stay clickable without edits.' : 'Edit view active: live Markdown in plain files.';
}));
all('[data-hint]').forEach((btn) => btn.addEventListener('click', () => {
  const box = btn.closest('.mini')!;
  all('[data-hint]', box).forEach((b) => b.classList.toggle('active', b === btn));
  const out = box.querySelector('[data-hint-out]');
  if (out && btn.dataset.hint) out.textContent = btn.dataset.hint;
}));

const colOrder = ['next', 'doing', 'done'];
const bindKb = (card: HTMLElement) => card.addEventListener('click', () => {
  const col = card.closest('[data-col]') as HTMLElement | null, box = card.closest('.mini');
  if (!col || !box) return;
  const nxt = colOrder[(colOrder.indexOf(col.dataset.col || 'next') + 1) % 3];
  box.querySelector(`[data-col="${nxt}"]`)?.appendChild(card);
  card.classList.toggle('struck', nxt === 'done');
  all('[data-col]', box).forEach((c) => { const k = c.querySelector('[data-col-count]'); if (k) k.textContent = String(all('[data-kb]', c).length); });
  const out = box.querySelector('[data-kb-out]');
  if (out) out.textContent = `Moved "${card.textContent}" to #status/${nxt}.`;
});
all('[data-kb]').forEach(bindKb);
all('[data-kb-add]').forEach((btn) => {
  let i = 0;
  const items = ['Verify OEE targets', 'Send invoice draft', 'Check rotor balance'];
  btn.addEventListener('click', () => {
    const box = btn.closest('.mini')!, nextCol = box.querySelector<HTMLElement>('[data-col="next"]');
    if (!nextCol) return;
    const c = doc.createElement('button'); c.type = 'button'; c.className = 'kb-card'; c.dataset.kb = '';
    c.textContent = items[i++ % 3]; bindKb(c); nextCol.appendChild(c);
    const k = nextCol.querySelector('[data-col-count]'); if (k) k.textContent = String(all('[data-kb]', nextCol).length);
    const out = box.querySelector('[data-kb-out]'); if (out) out.textContent = `Added "${c.textContent}" to #status/next.`;
  });
});
all('[data-ft-view]').forEach((b) => b.addEventListener('click', () => {
  const box = b.closest('.mini')!, v = b.dataset.ftView || 'kanban';
  pressGrp(all('[data-ft-view]', box), b);
  all('[data-task-pane]', box).forEach((p) => { p.hidden = p.dataset.taskPane !== v; });
  const add = box.querySelector<HTMLElement>('[data-kb-add]');
  if (add) add.hidden = v !== 'kanban';
}));
all('[data-eisen]').forEach((q) => q.addEventListener('click', () => {
  const done = q.classList.toggle('done'), out = q.closest('.mini')?.querySelector('[data-kb-out]');
  if (out) out.textContent = `${q.querySelector('strong')?.textContent}: ${q.querySelector('span')?.textContent} (${done ? 'done' : 'open'}).`;
}));

const pickG = (n: HTMLElement) => {
  const box = n.closest('.mini')!, g = n.dataset.gnode || '';
  all('[data-gnode]', box).forEach((x) => x.classList.toggle('active', x === n));
  box.querySelectorAll<SVGElement>('[data-pair]').forEach((e) => e.classList.toggle('on', (e.dataset.pair || '').split(',').includes(g)));
  const out = box.querySelector('[data-graph-out]');
  if (out && n.dataset.ginfo) out.textContent = n.dataset.ginfo;
};
all('[data-gnode]').forEach((n) => {
  n.addEventListener('click', () => pickG(n));
  n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickG(n); } });
});
all('[data-gdepth]').forEach((b) => b.addEventListener('click', () => {
  const box = b.closest('.mini')!, d1 = b.dataset.gdepth === '1';
  box.classList.toggle('depth-1', d1);
  pressGrp(all('[data-gdepth]', box), b);
  const out = box.querySelector('[data-graph-out]');
  if (out) out.textContent = d1 ? 'Depth 1: direct links only.' : 'Depth 2: includes neighbour notes.';
}));

all('[data-ft-mod]').forEach((sw) => sw.addEventListener('click', () => {
  flip(sw, 'aria-checked');
  const box = sw.closest('.mini')!, list = all('[data-ft-mod]', box);
  const on = list.filter((x) => x.getAttribute('aria-checked') === 'true').map((x) => x.dataset.ftMod);
  const out = box.querySelector('[data-ft-mod-out]');
  if (out) out.textContent = on.length ? `Active: ${on.join(', ')} (${list.length - on.length} off · 0 index tables).` : 'All optional modules off · 0 index tables.';
}));
all('[data-atomic-btn]').forEach((b) => {
  let s = 0;
  const msgs = ['1/4: Write .tmp (original untouched)', '2/4: Flush & fsync() buffer', '3/4: Atomic rename .tmp -> .md', '4/4: File intact (0 torn writes).'];
  b.addEventListener('click', () => {
    const out = b.closest('.mini')?.querySelector('[data-atomic-out]');
    if (out) out.textContent = msgs[s++ % 4];
  });
});
