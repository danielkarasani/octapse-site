// Interactive playground scripts loaded exclusively on /demo and /features.
// Readable TypeScript replacement for monolithic site.ts handlers.

const doc = document;
const byId = (id: string) => doc.getElementById(id);
const qs = <T extends Element>(sel: string, parent: ParentNode = doc) => parent.querySelector<T>(sel);
const all = <T extends Element>(sel: string, parent: ParentNode = doc) => [...parent.querySelectorAll<T>(sel)];
const setText = (target: string | Element | null, text: string) => {
  const el = typeof target === 'string' ? byId(target) : target;
  if (el) el.textContent = text;
};
const pad2 = (n: number) => String(n).padStart(2, '0');
const fmtClock = (secsOrMins: number, base = 0) => `${pad2(base + ((secsOrMins / 60) | 0))}:${pad2(secsOrMins % 60)}`;
const mkEl = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>) =>
  Object.assign(doc.createElement(tag), props);
const isOn = (el: Element | null, attr = 'aria-pressed') => el?.getAttribute(attr) === 'true';
const toggleAttr = (el: Element | null, attr = 'aria-pressed') => {
  if (!el) return false;
  const next = !isOn(el, attr);
  el.setAttribute(attr, String(next));
  return next;
};
const setOnly = (sel: string, cls: string, active: Element, root: ParentNode = doc) =>
  all(sel, root).forEach((node) => node.classList.toggle(cls, node === active));
const forEachId = (ids: string | undefined, fn: (el: HTMLElement) => void) =>
  ids?.split(',').forEach((id) => {
    const el = byId(id);
    if (el) fn(el);
  });

// 1. Workspace sidebar, filter, Command Palette, synced tasks & 4-state cycler
const sideBtns = all<HTMLElement>('.side-btn');
const notePanels = all<HTMLElement>('[data-note-panel]');
const openNote = (noteId: string) => {
  sideBtns.forEach((btn) => {
    const active = btn.dataset.note === noteId;
    btn.classList.toggle('active', active);
    if (active && btn.dataset.path) setText('win-path', btn.dataset.path);
  });
  notePanels.forEach((panel) => (panel.hidden = panel.dataset.notePanel !== noteId));
};

const cmdDrawer = byId('cmd-drawer');
const cmdBtn = byId('cmd-btn');
const cmdInput = byId('cmd-input') as HTMLInputElement | null;
const filterCmd = (query = '') =>
  all<HTMLElement>('[data-cmd-row]').forEach((row) => {
    row.hidden = !!query && !(row.dataset.cmdQ || row.textContent || '').toLowerCase().includes(query);
  });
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
  const query = (ev.target as HTMLInputElement).value.trim().toLowerCase();
  let visible = 0;
  sideBtns.forEach((btn) => {
    const match = !query || `${btn.textContent} ${btn.dataset.search || ''}`.toLowerCase().includes(query);
    btn.hidden = !match;
    if (match) visible++;
  });
  all<HTMLElement>('.side-group').forEach((group) => {
    let hasVisible = false;
    for (let sib = group.nextElementSibling as HTMLElement | null; sib?.matches('.side-btn'); sib = sib.nextElementSibling as HTMLElement | null) {
      hasVisible ||= !sib.hidden;
    }
    group.hidden = !hasVisible;
  });
  const emptyMsg = byId('side-empty');
  if (emptyMsg) emptyMsg.hidden = visible > 0;
});

cmdInput?.addEventListener('input', () => filterCmd(cmdInput.value.trim().toLowerCase()));

doc.addEventListener('keydown', (ev: KeyboardEvent) => {
  const target = ev.target as HTMLElement | null;
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k' && cmdDrawer) {
    ev.preventDefault();
    setCmdOpen(cmdDrawer.hidden);
  } else if (ev.key === 'Escape' && cmdDrawer && !cmdDrawer.hidden) {
    setCmdOpen(false);
  } else if ((ev.key === 'Enter' || ev.key === ' ') && target?.dataset?.gnode !== undefined) {
    ev.preventDefault();
    target.click();
  }
});

const taskBoxes = all<HTMLInputElement>('.hero-cb');
const extraTask = byId('ws-extra-task');
const updateTaskCounts = () => {
  const renderCount = (id: string, ids: string) => {
    const done = [...ids].filter((k) => taskBoxes.some((box) => box.checked && box.dataset.task === k)).length;
    setText(id, `${done} of ${ids.length} tasks done`);
  };
  renderCount('hero-count', extraTask && !extraTask.hidden ? '0124' : '012');
  renderCount('tasks-count', '0123');
};
const syncTask = (taskId: string | undefined, checked: boolean, token?: string) => {
  taskBoxes.forEach((box) => box.dataset.task === taskId && (box.checked = checked));
  all(`[data-src-task="${taskId}"]`).forEach((span) => {
    span.textContent = token || (checked ? 'x' : '\u00a0');
    span.classList.add('changed');
  });
  updateTaskCounts();
};
taskBoxes.forEach((box) => box.addEventListener('change', () => syncTask(box.dataset.task, box.checked)));

// 2. Focus Pomodoro / Stopwatch state (wired into unified click handler below)
const clock = byId('ws-clock');
const ring = byId('ws-ring');
const toggleBtn = byId('ws-toggle');
const modeLabel = byId('ws-mode-label');
const plannerPanel = byId('h-p2');
const focusTask = byId('ws-focus-task');

let fullSeconds = 1500;
let secondsLeft = 1122;
let stopwatch = false;
let running = false;
let timerId = 0;
let loggedCount = 0;

const renderClock = () => {
  if (!clock || !ring) return;
  clock.firstChild!.nodeValue = fmtClock(secondsLeft);
  const frac = stopwatch ? (secondsLeft % 60) / 60 : secondsLeft / fullSeconds;
  ring.style.strokeDashoffset = String(326.7 * (1 - frac));
};
const stopTimer = () => {
  clearInterval(timerId);
  timerId = 0;
  running = false;
  setText(toggleBtn, 'Start');
};
byId('h-t1')?.parentElement?.addEventListener('tabchange', () => {
  if (plannerPanel?.hidden && running) stopTimer();
});

// 3. Domain Diagrams comparison label + Pairwise Ranking state
const diagCmp = byId('diag-cmp');
const diagSeg = qs('.domain-seg');
const syncDiagram = () => {
  const activeTab = qs<HTMLElement>('[aria-selected="true"]', diagSeg || doc);
  if (!activeTab) return;
  const { cmpLabel, file, stCmp, stBase } = activeTab.dataset;
  if (cmpLabel) setText(diagCmp, cmpLabel);
  if (file) setText('diag-file', file);
  setText('diag-status', (isOn(diagCmp) ? stCmp : stBase) || '');
};
diagSeg?.addEventListener('tabchange', syncDiagram);

let rankIndex = 0;
let kbIndex = 0;
const rankInitialA = byId('rank-ta')?.innerHTML || '';
const rankInitialB = byId('rank-tb')?.innerHTML || '';
const rankInitialOut = byId('rank-out')?.textContent || '';
const rankPairs = (byId('lab-p-rank')?.dataset.pairs || '').split(';').map((pair) => pair.split('|'));
const renderRankPrompt = () => {
  const pair = rankPairs[rankIndex];
  if (pair) {
    setText('rank-step', `Pair ${rankIndex + 1}/${rankPairs.length}: Pick priority`);
    setText('rank-a', pair[0]);
    setText('rank-b', pair[1]);
  } else {
    setText('rank-step', 'Ranking complete: Tiers saved to Ranking-Board.md.');
    setText('rank-out', 'Ordered list saved inside Ranking-Board.md.');
  }
};

// 4. Unified click handler for interactive demo & feature widgets
doc.addEventListener('click', (ev: Event) => {
  const el = (ev.target as Element | null)?.closest<HTMLElement>('button, [data-cmd-row], [data-gnode]');
  if (!el) return;

  const ds = el.dataset;
  const miniScope = el.closest<HTMLElement>('.mini');
  const scope: ParentNode = miniScope || doc;
  const findTarget = (sel: string) => (sel === '.mini' ? miniScope : byId(sel) || qs<HTMLElement>(sel, scope));
  const applyKV = (spec: string | undefined, asValue = false) =>
    spec?.split('||').forEach((entry) => {
      const idx = entry.indexOf('=');
      const target = findTarget(entry.slice(0, idx));
      const val = entry.slice(idx + 1);
      if (target) asValue ? ((target as HTMLInputElement).value = val) : (target.textContent = val);
    });

  const group = el.closest('[role="group"]');
  if (group && !('tog' in ds)) {
    all('button', group).forEach((btn) => btn.setAttribute('aria-pressed', String(btn === el)));
  }

  let toggledOn = false;
  if (ds.tog) {
    toggledOn = toggleAttr(el, ds.tog === 'checked' ? 'aria-checked' : 'aria-pressed');
    applyKV(toggledOn ? ds.on : ds.off);
  }
  if (ds.cls) {
    const [targetSel, className, mode] = ds.cls.split(':');
    findTarget(targetSel)?.classList.toggle(className, mode ? (mode === 'inv' ? !toggledOn : mode === '1') : toggledOn);
  }
  if (ds.attr) {
    const [targetSel, attr, val] = ds.attr.split(':');
    findTarget(targetSel)?.setAttribute(attr, val);
  }
  if (ds.panes) {
    const [attr, val] = ds.panes.split(':');
    all<HTMLElement>(`[${attr}]`, scope).forEach((pane) => (pane.hidden = pane.getAttribute(attr) !== val));
  }
  if (ds.pick) setOnly(ds.pick, 'active', el, scope);
  applyKV(ds.say);
  applyKV(ds.val, true);
  if (ds.cyc) {
    const [sel, ...opts] = ds.cyc.split('|');
    const idx = +(ds.cyci || 0);
    ds.cyci = String(idx + 1);
    setText(findTarget(sel), opts[idx % opts.length]);
  }

  forEachId(ds.en, (node) => ((node as HTMLButtonElement).disabled = false));
  forEachId(ds.dis, (node) => ((node as HTMLButtonElement).disabled = true));
  forEachId(ds.hide, (node) => (node.hidden = true));
  if (ds.cmd) setCmdOpen(ds.cmd === 't' ? (cmdDrawer?.hidden ?? true) : false);
  forEachId(ds.go, (node) => node.click());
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
        timerId = window.setInterval(() => {
          if (doc.hidden || plannerPanel?.hidden) return;
          secondsLeft = stopwatch ? secondsLeft + 1 : Math.max(0, secondsLeft - 1);
          renderClock();
          if (!stopwatch && secondsLeft <= 0) stopTimer();
        }, 1000);
      }
    }
  } else if (id === 'ws-reset' || ds.preset) {
    stopTimer();
    if (ds.preset) {
      stopwatch = ds.preset === 'sw';
      fullSeconds = ds.preset === '90' ? 5400 : ds.preset === '50' ? 3000 : 1500;
      setText(modeLabel, stopwatch ? 'Stopwatch' : 'Pomodoro');
    }
    secondsLeft = stopwatch ? 0 : fullSeconds;
    renderClock();
  } else if (id === 'ws-log-btn') {
    const startMins = 15 + loggedCount++ * 25;
    const span = `${fmtClock(startMins, 10)}-${fmtClock(startMins + 25, 10)}`;
    const taskName = (focusTask?.textContent || 'Focus').slice(0, 34);
    const line = `\n- ${span} Note: ${taskName}`;
    forEachId('ws-log,daily-log-raw', (n) => (n.textContent += line));
    const li = mkEl('li');
    li.append(mkEl('code', { textContent: span }), ` Note: ${taskName}`);
    byId('daily-log-list')?.append(li);
    const todayCell = byId('ws-heat-today');
    if (todayCell) {
      const mins = +(todayCell.dataset.mins || 85) + 25;
      const msg = `Thu (today): ${mins}m logged \u00b7 no streaks`;
      todayCell.dataset.mins = String(mins);
      if (mins >= 90) todayCell.classList.replace('lvl-2', 'lvl-3');
      todayCell.dataset.say = `ws-heat-out=${msg}`;
      setText('ws-heat-out', msg);
    }
    const quest = byId('ws-quest');
    if (quest) {
      const nextHrs = Math.min(5, +(+(quest.dataset.hrs || 3.5) + 0.4).toFixed(1));
      quest.dataset.hrs = String(nextHrs);
      setText('ws-quest-txt', `Quest: Deep work \u00b7 ${nextHrs.toFixed(1)} / 5.0 h`);
      const qFill = byId('ws-quest-fill');
      if (qFill) qFill.style.width = `${(nextHrs / 5) * 100}%`;
    }
  } else if (ds.act === 'task' && extraTask) {
    openNote('weekly');
    extraTask.hidden = !toggleAttr(el);
    updateTaskCounts();
  } else if ('taskState' in ds) {
    const nextState = (+ds.taskState! + 1) % 4;
    const tok = ' /x-'[nextState];
    ds.taskState = String(nextState);
    ds.state = tok.trim() || 'open';
    el.textContent = `[${tok}] ${['Open', 'In progress', 'Done', 'Dropped'][nextState]}`;
    syncTask('2', nextState > 1, tok);
  } else if (el.matches('.q-btn')) {
    const row = el.closest<HTMLElement>('.q-item');
    if (row) {
      setOnly('.q-item', 'now', row);
      if (row.dataset.qtitle) setText(focusTask, row.dataset.qtitle);
    }
  } else if (ds.qmove) {
    const row = el.closest('.q-item');
    const qList = byId('q-list');
    const sib = ds.qmove < '0' ? row?.previousElementSibling : row?.nextElementSibling;
    if (row && qList && sib) ds.qmove < '0' ? qList.insertBefore(row, sib) : qList.insertBefore(sib, row);
  } else if (id === 'diag-cmp') {
    byId('diag-stage')?.classList.toggle('show-cmp', toggleAttr(el));
    syncDiagram();
  } else if (ds.mod) {
    const checked = toggleAttr(el, 'aria-checked');
    const previewChip = qs<HTMLElement>(`[data-mp="${ds.mod}"]`);
    if (previewChip) previewChip.hidden = !checked;
    const box = el.closest('.modules-box, .mini') || doc;
    const switches = all<HTMLElement>('[data-mod]', box);
    const active = switches.filter((s) => isOn(s, 'aria-checked')).map((s) => s.dataset.mod);
    setText(
      qs('[data-mod-out]', box),
      active.length
        ? `Active: ${active.join(', ')} (${switches.length - active.length} off).`
        : 'Active: Notes & tasks only (optional modules off).',
    );
  } else if (('kb' in ds || ds.kbAdd) && miniScope) {
    const cols = ['next', 'doing', 'done'];
    const currentCol = el.closest<HTMLElement>('[data-col]')?.dataset.col || '';
    const nextColName = 'kb' in ds ? cols[(cols.indexOf(currentCol) + 1) % 3] : 'next';
    const nextCol = qs(`[data-col="${nextColName}"]`, miniScope);
    const addOpts = ds.kbAdd?.split('|');
    const card = addOpts
      ? mkEl('button', { type: 'button', className: 'kb-card', textContent: addOpts[kbIndex++ % addOpts.length] })
      : el;
    if (addOpts) card.dataset.kb = '';
    if (nextCol) {
      nextCol.append(card);
      card.classList.toggle('struck', nextColName === 'done');
      all('[data-col]', miniScope).forEach((col) => setText(qs('[data-col-count]', col), String(all('[data-kb]', col).length)));
      setText(qs('[data-kb-out]', miniScope), ds.kbAdd ? `Added "${card.textContent}".` : `Moved "${card.textContent}" -> #status/${nextColName}.`);
    }
  } else if ('eisen' in ds) {
    const done = el.classList.toggle('done');
    setText(qs('[data-kb-out]', scope), `${qs('strong', el)?.textContent}: ${qs('span', el)?.textContent} (${done ? 'done' : 'open'}).`);
  } else if ('gnode' in ds) {
    const nodeKey = ds.gnode || '';
    all<SVGElement>('[data-pair]', scope).forEach((edge) => {
      edge.classList.toggle('on', (edge.dataset.pair || '').split(',').includes(nodeKey));
    });
  } else if (ds.rankPick) {
    const pair = rankPairs[rankIndex];
    const addToTier = (tierId: string, label: string) => {
      const box = byId(tierId);
      if (!box) return;
      qs('[data-empty]', box)?.remove();
      box.append(mkEl('span', { className: 'kb-card', textContent: label }));
    };
    if (pair) {
      addToTier(ds.rankPick === 'b' ? 'rank-tb' : 'rank-ta', pair[0]);
      addToTier(ds.rankPick === 'a' ? 'rank-tb' : 'rank-ta', pair[1]);
      rankIndex++;
      renderRankPrompt();
    }
  } else if (id === 'rank-reset') {
    rankIndex = 0;
    const ta = byId('rank-ta');
    const tb = byId('rank-tb');
    if (ta) ta.innerHTML = rankInitialA;
    if (tb) tb.innerHTML = rankInitialB;
    setText('rank-out', rankInitialOut);
    renderRankPrompt();
  } else if (id === 'typ-export') {
    const fileName = (byId('typ-file')?.textContent || 'Doc.typ').split(' ')[0].replace('.typ', '.pdf');
    setText('typ-status', `Exported ${fileName} offline via Typst.`);
  } else if (ds.pdfHl && !el.classList.contains('is-hl')) {
    el.classList.add('is-hl');
    const notesEl = byId('pdf-notes');
    if (notesEl) notesEl.textContent += `\n- "${ds.pdfHl}" ![[Inverter-Datasheet.pdf#page=3]]`;
  } else if (id === 'qc-add') {
    const input = byId('qc-input') as HTMLInputElement | null;
    const log = byId('qc-log');
    const text = input?.value.trim();
    if (log && text) {
      log.textContent += `\n- 22:45 ${text}`;
      if (input) input.value = '';
    }
  }
});
