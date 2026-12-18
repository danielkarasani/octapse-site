// Interactive playground scripts loaded exclusively on /demo (Workspace, DomainDiagrams, FieldExplorer, ModulesSandbox, AppToolsLab).

const doc = document;
const byId = (id: string) => doc.getElementById(id);
const qs = <T extends Element>(sel: string, parent: ParentNode = doc) => parent.querySelector<T>(sel);
const all = <T extends Element>(sel: string, parent: ParentNode = doc) => [...parent.querySelectorAll<T>(sel)];
const setText = (target: string | Element | null, text: string) => {
  const el = typeof target === 'string' ? byId(target) : target;
  if (el) el.textContent = text;
};
const pad2 = (n: number) => String(n).padStart(2, '0');
const fmtClock = (s: number, base = 0) => `${pad2(base + ((s / 60) | 0))}:${pad2(s % 60)}`;
const mkEl = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>) =>
  Object.assign(doc.createElement(tag), props);
const isOn = (el: Element | null, attr = 'aria-pressed') => el?.getAttribute(attr) === 'true';
const flip = (el: Element | null, attr = 'aria-pressed') => {
  if (!el) return false;
  const next = !isOn(el, attr);
  el.setAttribute(attr, String(next));
  return next;
};
const setOnly = (sel: string, cls: string, active: Element, root: ParentNode = doc) =>
  all(sel, root).forEach((n) => n.classList.toggle(cls, n === active));
const byIds = (ids: string | undefined, fn: (el: HTMLElement) => void) =>
  ids?.split(',').forEach((id) => {
    const el = byId(id);
    if (el) fn(el);
  });

// Activate diagram tab when deep-linking directly to /demo#mech, #ind, #ctrl, or #energy
const syncDiagHash = () => {
  const raw = location.hash.slice(1);
  if (/^(mech|ind|ctrl|energy)$/.test(raw)) byId(`d-t-${raw === 'ctrl' ? 'control' : raw}`)?.click();
};
syncDiagHash();
addEventListener('hashchange', syncDiagHash);

// 1. Workspace sidebar, filter, Command Palette, synced tasks & 4-state cycler
const sideBtns = all<HTMLElement>('.side-btn');
const notePanels = all<HTMLElement>('[data-note-panel]');
const openNote = (noteId: string) => {
  sideBtns.forEach((btn) => {
    const on = btn.dataset.note === noteId;
    btn.classList.toggle('active', on);
    if (on && btn.dataset.path) setText('win-path', btn.dataset.path);
  });
  notePanels.forEach((p) => (p.hidden = p.dataset.notePanel !== noteId));
};

const cmdDrawer = byId('cmd-drawer');
const cmdBtn = byId('cmd-btn');
const cmdInput = byId('cmd-input') as HTMLInputElement | null;
const filterCmd = (q = '') =>
  all<HTMLElement>('[data-cmd-row]').forEach(
    (r) => (r.hidden = !!q && !(r.dataset.cmdQ || r.textContent || '').toLowerCase().includes(q)),
  );
const setCmdOpen = (open: boolean) => {
  if (!cmdDrawer || !cmdBtn) return;
  cmdDrawer.hidden = !open;
  cmdBtn.setAttribute('aria-expanded', String(open));
  if (open && cmdInput) {
    cmdInput.value = '';
    filterCmd();
    cmdInput.focus();
  }
};

byId('side-filter')?.addEventListener('input', (ev) => {
  const q = (ev.target as HTMLInputElement).value.trim().toLowerCase();
  let shown = 0;
  sideBtns.forEach((btn) => {
    const ok = !q || `${btn.textContent} ${btn.dataset.search || ''}`.toLowerCase().includes(q);
    btn.hidden = !ok;
    if (ok) shown++;
  });
  all<HTMLElement>('.side-group').forEach((g) => {
    let any = false;
    for (let s = g.nextElementSibling as HTMLElement | null; s?.matches('.side-btn'); s = s.nextElementSibling as HTMLElement | null) {
      any ||= !s.hidden;
    }
    g.hidden = !any;
  });
  const empty = byId('side-empty');
  if (empty) empty.hidden = shown > 0;
});

cmdInput?.addEventListener('input', () => filterCmd(cmdInput.value.trim().toLowerCase()));

doc.addEventListener('keydown', (ev: KeyboardEvent) => {
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k' && cmdDrawer) {
    ev.preventDefault();
    setCmdOpen(cmdDrawer.hidden);
  } else if (ev.key === 'Escape' && cmdDrawer && !cmdDrawer.hidden) {
    setCmdOpen(false);
  }
});

const boxes = all<HTMLInputElement>('.hero-cb');
const extraTask = byId('ws-extra-task');
const updateCounts = () => {
  const writeCount = (id: string, ids: string) =>
    setText(id, `${[...ids].filter((k) => boxes.some((b) => b.checked && b.dataset.task === k)).length} of ${ids.length} tasks done`);
  writeCount('hero-count', extraTask && !extraTask.hidden ? '0124' : '012');
  writeCount('tasks-count', '0123');
};
const syncTask = (id: string | undefined, checked: boolean, tok?: string) => {
  boxes.forEach((b) => b.dataset.task === id && (b.checked = checked));
  all(`[data-src-task="${id}"]`).forEach((s) => {
    s.textContent = tok || (checked ? 'x' : '\u00a0');
    s.classList.add('changed');
  });
  updateCounts();
};
boxes.forEach((b) => b.addEventListener('change', () => syncTask(b.dataset.task, b.checked)));

// 2. Focus Pomodoro / Stopwatch state
const clock = byId('ws-clock');
const ring = byId('ws-ring');
const toggleBtn = byId('ws-toggle');
const modeLabel = byId('ws-mode-label');
const planner = byId('h-p2');
const focusTask = byId('ws-focus-task');

let full = 1500;
let left = 1122;
let sw = false;
let running = false;
let tid = 0;
let logged = 0;

const renderClock = () => {
  if (!clock || !ring) return;
  clock.firstChild!.nodeValue = fmtClock(left);
  ring.style.strokeDashoffset = String(326.7 * (1 - (sw ? (left % 60) / 60 : left / full)));
};
const stopTimer = () => {
  clearInterval(tid);
  tid = 0;
  running = false;
  setText(toggleBtn, 'Start');
};
byId('h-t1')?.parentElement?.addEventListener('tabchange', () => planner?.hidden && running && stopTimer());

// 3. Domain Diagrams comparison label + Pairwise Ranking state
const diagCmp = byId('diag-cmp');
const diagSeg = qs('.domain-seg');
const syncDiag = () => {
  const tab = qs<HTMLElement>('[aria-selected="true"]', diagSeg || doc);
  if (!tab) return;
  const { cmpLabel, file, stCmp, stBase } = tab.dataset;
  if (cmpLabel) setText(diagCmp, cmpLabel);
  if (file) setText('diag-file', file);
  setText('diag-status', (isOn(diagCmp) ? stCmp : stBase) || '');
};
diagSeg?.addEventListener('tabchange', syncDiag);

let rankIdx = 0;
const rankA0 = byId('rank-ta')?.innerHTML || '';
const rankB0 = byId('rank-tb')?.innerHTML || '';
const rankOut0 = byId('rank-out')?.textContent || '';
const pairs = (byId('lab-p-rank')?.dataset.pairs || '').split(';').map((p) => p.split('|'));
const showPair = () => {
  const p = pairs[rankIdx];
  if (p) {
    setText('rank-step', `Pair ${rankIdx + 1}/${pairs.length}: Pick priority`);
    setText('rank-a', p[0]);
    setText('rank-b', p[1]);
  } else {
    setText('rank-step', 'Ranking complete: Tiers saved to Ranking-Board.md.');
    setText('rank-out', 'Ordered list saved inside Ranking-Board.md.');
  }
};

// 4. Unified click handler for interactive demo widgets
doc.addEventListener('click', (ev: Event) => {
  const el = (ev.target as Element | null)?.closest<HTMLElement>('button, [data-cmd-row]');
  if (!el) return;

  const ds = el.dataset;
  const find = (sel: string) => byId(sel) || qs<HTMLElement>(sel);
  const applyKV = (spec: string | undefined, asVal = false) =>
    spec?.split('||').forEach((kv) => {
      const i = kv.indexOf('=');
      const t = find(kv.slice(0, i));
      const v = kv.slice(i + 1);
      if (t) asVal ? ((t as HTMLInputElement).value = v) : (t.textContent = v);
    });

  const grp = el.closest('[role="group"]');
  if (grp && !('tog' in ds)) all('button', grp).forEach((b) => b.setAttribute('aria-pressed', String(b === el)));

  let tog = false;
  if (ds.tog) {
    tog = flip(el, ds.tog === 'checked' ? 'aria-checked' : 'aria-pressed');
    applyKV(tog ? ds.on : ds.off);
  }
  if (ds.cls) {
    const [sel, cls, mode] = ds.cls.split(':');
    find(sel)?.classList.toggle(cls, mode ? (mode === 'inv' ? !tog : mode === '1') : tog);
  }
  if (ds.attr) {
    const [sel, k, v] = ds.attr.split(':');
    find(sel)?.setAttribute(k, v);
  }
  if (ds.panes) {
    const [k, v] = ds.panes.split(':');
    all<HTMLElement>(`[${k}]`).forEach((p) => (p.hidden = p.getAttribute(k) !== v));
  }
  if (ds.pick) setOnly(ds.pick, 'active', el);
  applyKV(ds.say);
  applyKV(ds.val, true);

  byIds(ds.en, (n) => ((n as HTMLButtonElement).disabled = false));
  byIds(ds.dis, (n) => ((n as HTMLButtonElement).disabled = true));
  byIds(ds.hide, (n) => (n.hidden = true));
  if (ds.cmd) setCmdOpen(ds.cmd === 't' ? (cmdDrawer?.hidden ?? true) : false);
  byIds(ds.go, (n) => n.click());
  if (ds.note) openNote(ds.note);
  if (ds.scroll) byId(ds.scroll)?.scrollIntoView();
  if ('cmdRow' in ds) setCmdOpen(false);

  const id = el.id;
  if (id === 'ws-toggle' && toggleBtn) {
    if (running) stopTimer();
    else {
      running = true;
      toggleBtn.textContent = 'Pause';
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tid = window.setInterval(() => {
          if (doc.hidden || planner?.hidden) return;
          left = sw ? left + 1 : Math.max(0, left - 1);
          renderClock();
          if (!sw && left <= 0) stopTimer();
        }, 1000);
      }
    }
  } else if (id === 'ws-reset' || ds.preset) {
    stopTimer();
    if (ds.preset) {
      sw = ds.preset === 'sw';
      full = ds.preset === '90' ? 5400 : ds.preset === '50' ? 3000 : 1500;
      setText(modeLabel, sw ? 'Stopwatch' : 'Pomodoro');
    }
    left = sw ? 0 : full;
    renderClock();
  } else if (id === 'ws-log-btn') {
    const start = 15 + logged++ * 25;
    const span = `${fmtClock(start, 10)}-${fmtClock(start + 25, 10)}`;
    const task = (focusTask?.textContent || 'Focus').slice(0, 34);
    byIds('ws-log,daily-log-raw', (n) => (n.textContent += `\n- ${span} Note: ${task}`));
    const li = mkEl('li');
    li.append(mkEl('code', { textContent: span }), ` Note: ${task}`);
    byId('daily-log-list')?.append(li);
    const today = byId('ws-heat-today');
    if (today) {
      const mins = +(today.dataset.mins || 85) + 25;
      const msg = `Thu (today): ${mins}m logged · no streaks`;
      today.dataset.mins = String(mins);
      if (mins >= 90) today.classList.add('lvl-3');
      today.dataset.say = `ws-heat-out=${msg}`;
      setText('ws-heat-out', msg);
    }
    const q = byId('ws-quest');
    if (q) {
      const hrs = Math.min(5, +(+(q.dataset.hrs || 3.5) + 0.4).toFixed(1));
      q.dataset.hrs = String(hrs);
      setText('ws-quest-txt', `Quest: Deep work · ${hrs.toFixed(1)} / 5.0 h`);
      const fill = byId('ws-quest-fill');
      if (fill) fill.style.width = `${hrs * 20}%`;
    }
  } else if (ds.act === 'task' && extraTask) {
    openNote('weekly');
    extraTask.hidden = !flip(el);
    updateCounts();
  } else if ('taskState' in ds) {
    const n = (+ds.taskState! + 1) % 4;
    const tok = ' /x-'[n];
    ds.taskState = String(n);
    ds.state = tok.trim() || 'open';
    el.textContent = `[${tok}] ${['Open', 'In progress', 'Done', 'Dropped'][n]}`;
    syncTask('2', n > 1, tok);
  } else if (el.matches('.q-btn')) {
    const row = el.closest<HTMLElement>('.q-item');
    if (row) {
      setOnly('.q-item', 'now', row);
      if (row.dataset.qtitle) setText(focusTask, row.dataset.qtitle);
    }
  } else if (ds.qmove) {
    const row = el.closest('.q-item');
    const list = byId('q-list');
    const sib = ds.qmove < '0' ? row?.previousElementSibling : row?.nextElementSibling;
    if (row && list && sib) ds.qmove < '0' ? list.insertBefore(row, sib) : list.insertBefore(sib, row);
  } else if (id === 'diag-cmp') {
    byId('diag-stage')?.classList.toggle('show-cmp', flip(el));
    syncDiag();
  } else if (ds.mod) {
    const on = flip(el, 'aria-checked');
    const chip = qs<HTMLElement>(`[data-mp="${ds.mod}"]`);
    if (chip) chip.hidden = !on;
    const box = el.closest('.modules-box') || doc;
    const allSw = all<HTMLElement>('[data-mod]', box);
    const active = allSw.filter((s) => isOn(s, 'aria-checked')).map((s) => s.dataset.mod);
    setText(
      qs('[data-mod-out]', box),
      active.length ? `Active: ${active.join(', ')} (${allSw.length - active.length} off).` : 'Active: Notes & tasks only (optional modules off).',
    );
  } else if (ds.rankPick) {
    const p = pairs[rankIdx];
    const add = (tid: string, txt: string) => {
      const box = byId(tid);
      if (!box) return;
      qs('[data-empty]', box)?.remove();
      box.append(mkEl('span', { className: 'kb-card', textContent: txt }));
    };
    if (p) {
      add(ds.rankPick === 'b' ? 'rank-tb' : 'rank-ta', p[0]);
      add(ds.rankPick === 'a' ? 'rank-tb' : 'rank-ta', p[1]);
      rankIdx++;
      showPair();
    }
  } else if (id === 'rank-reset') {
    rankIdx = 0;
    const ta = byId('rank-ta');
    const tb = byId('rank-tb');
    if (ta) ta.innerHTML = rankA0;
    if (tb) tb.innerHTML = rankB0;
    setText('rank-out', rankOut0);
    showPair();
  } else if (id === 'typ-export') {
    setText('typ-status', `Exported ${(byId('typ-file')?.textContent || 'Doc.typ').split(' ')[0].replace('.typ', '.pdf')} offline via Typst.`);
  } else if (ds.pdfHl && !el.classList.contains('is-hl')) {
    el.classList.add('is-hl');
    const out = byId('pdf-notes');
    if (out) out.textContent += `\n- "${ds.pdfHl}" ![[Inverter-Datasheet.pdf#page=3]]`;
  } else if (id === 'qc-add') {
    const inp = byId('qc-input') as HTMLInputElement | null;
    const log = byId('qc-log');
    const txt = inp?.value.trim();
    if (log && txt) {
      log.textContent += `\n- 22:45 ${txt}`;
      if (inp) inp.value = '';
    }
  }
});
