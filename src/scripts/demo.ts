// Interactive playground scripts loaded exclusively on /demo (Workspace, DomainDiagrams, FieldExplorer, ModulesSandbox, AppToolsLab).
// Holds no words: every text it writes comes from the page, from data-* attributes on the element it writes to
// (data-tpl with {placeholders}, data-on / data-off, data-states). Only the attributes of the blocks owned by
// FieldExplorer, ModulesSandbox and AppToolsLab keep an English fallback here.

const doc = document;
const byId = (id: string) => doc.getElementById(id);
const qs = <T extends Element>(s: string, p: ParentNode = doc) => p.querySelector<T>(s);
const all = <T extends Element>(s: string, p: ParentNode = doc) => [...p.querySelectorAll<T>(s)];
const find = (s: string) => byId(s) || qs<HTMLElement>(s);
const say = (t: string | Element | null, s: string) => {
  const el = typeof t === 'string' ? find(t) : t;
  if (el) el.textContent = s;
  return s;
};
// List separator of the page's language: Chinese joins names with 、, every other language with a comma.
const sep = /^(zh|ja)/.test(doc.documentElement.lang) ? '、' : ', ';
const pad = (n: number) => (n < 10 ? '0' : '') + n;
const clk = (s: number, b = 0) => `${pad(b + ((s / 60) | 0))}:${pad(s % 60)}`;
const mk = (tag: 'li' | 'code' | 'span', props: object) => Object.assign(doc.createElement(tag), props);
const on = (el: Element | null, a = 'aria-pressed') => el?.getAttribute(a) === 'true';
const flip = (el: Element | null, a = 'aria-pressed') => {
  const v = !on(el, a);
  el?.setAttribute(a, String(v));
  return v;
};
const pick = (sel: string, cls: string, active: Element) => all(sel).forEach((n) => n.classList.toggle(cls, n === active));
const each = (ids: string | undefined, fn: (el: HTMLElement) => void) =>
  ids?.split(',').forEach((id) => {
    const el = byId(id);
    if (el) fn(el);
  });
const tpl = (el: Element | null, attr: string, fallback = '', vals: Record<string, string | number> = {}) =>
  (el?.getAttribute(attr) ?? fallback).replace(/\{(\w+)\}/g, (m, k) => String(vals[k] ?? m));
const dec = (x: number) => x.toLocaleString(doc.documentElement.lang || 'en', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const filt = (items: HTMLElement[], q = '') =>
  items.filter((el) => !(el.hidden = !!q && !`${el.textContent} ${el.dataset.search || el.dataset.cmdQ || ''}`.toLowerCase().includes(q))).length;

// Sidebar, filter, Command Palette, synced tasks & Focus timer
const sideBtns = all<HTMLElement>('.side-btn');
const fileBtns = all<HTMLElement>('[data-sb-pane="files"] .side-btn');
const panels = all<HTMLElement>('[data-note-panel]');
const openNote = (id: string) => {
  sideBtns.forEach((b) => b.classList.toggle('active', b.dataset.note === id) && b.dataset.path && say('win-path', b.dataset.path));
  panels.forEach((p) => (p.hidden = p.dataset.notePanel !== id));
};

const cmdDrawer = byId('cmd-drawer');
const cmdBtn = byId('cmd-btn');
const cmdIn = byId('cmd-input') as HTMLInputElement | null;
const cmdRows = all<HTMLElement>('[data-cmd-row]');
const setCmd = (open: boolean) => {
  if (!cmdDrawer || !cmdBtn) return;
  cmdDrawer.hidden = !open;
  cmdBtn.setAttribute('aria-expanded', String(open));
  if (open && cmdIn) {
    cmdIn.value = '';
    filt(cmdRows);
    cmdIn.focus();
  }
};

byId('side-filter')?.addEventListener('input', (ev) => {
  const em = byId('side-empty');
  if (em) em.hidden = filt(fileBtns, (ev.target as HTMLInputElement).value.trim().toLowerCase()) > 0;
});
cmdIn?.addEventListener('input', () => filt(cmdRows, cmdIn.value.trim().toLowerCase()));
doc.addEventListener('keydown', (ev: KeyboardEvent) => {
  // Ctrl+P as in the app, but only while the preview has the focus: elsewhere on the page it still prints.
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'p' && cmdDrawer && (ev.target as Element | null)?.closest?.('#app-frame')) {
    ev.preventDefault();
    setCmd(cmdDrawer.hidden);
  } else if (ev.key === 'Escape' && cmdDrawer && !cmdDrawer.hidden) setCmd(false);
});

const boxes = all<HTMLInputElement>('.hero-cb');
const extra = byId('ws-extra-task');
const updateCounts = () => {
  const cnt = (id: string, keys: string) =>
    say(id, tpl(byId(id), 'data-tpl', '', {
      done: [...keys].filter((k) => boxes.some((b) => b.checked && b.dataset.task === k)).length,
      total: keys.length,
    }));
  cnt('hero-count', extra && !extra.hidden ? '0124' : '012');
  cnt('tasks-count', '0123');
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

const clock = byId('ws-clock');
const ring = byId('ws-ring');
const togBtn = byId('ws-toggle');
const planner = byId('h-p2');
const fTask = byId('ws-focus-task');
let full = 1500;
let left = 1122;
let sw = false;
let run = false;
let tid = 0;
let logged = 0;

const drawClock = () => {
  if (!clock || !ring) return;
  clock.firstChild!.nodeValue = clk(left);
  ring.style.strokeDashoffset = String(326.7 * (1 - (sw ? (left % 60) / 60 : left / full)));
};
const stopClk = () => {
  clearInterval(tid);
  tid = 0;
  run = false;
  say(togBtn, tpl(togBtn, 'data-off'));
};
byId('h-t1')?.parentElement?.addEventListener('tabchange', () => planner?.hidden && run && stopClk());

const dCmp = byId('diag-cmp');
const dSeg = qs('.domain-seg');
const syncDiag = () => {
  const t = qs<HTMLElement>('[aria-selected="true"]', dSeg || doc);
  if (!t) return;
  const { cmpLabel, file, stCmp, stBase } = t.dataset;
  if (cmpLabel) say(dCmp, cmpLabel);
  if (file) say('diag-file', file);
  say('diag-status', (on(dCmp) ? stCmp : stBase) || '');
};
dSeg?.addEventListener('tabchange', syncDiag);

let rankIdx = 0;
const pairs = (byId('lab-p-rank')?.dataset.pairs || '').split(';').map((p) => p.split('|'));
const showPair = () => {
  const p = pairs[rankIdx];
  const step = byId('rank-step');
  say(step, p ? tpl(step, 'data-tpl', 'Pair {i}/{n}: Pick priority', { i: rankIdx + 1, n: pairs.length }) : tpl(step, 'data-done', 'Ranking saved.'));
  if (p) {
    say('rank-a', p[0]);
    say('rank-b', p[1]);
  } else say('rank-out', tpl(byId('rank-out'), 'data-done', 'Ordered tiers saved in Ranking-Board.md.'));
};

const kvApply = (spec: string | undefined, asVal = false) =>
  spec?.split('||').forEach((kv) => {
    const i = kv.indexOf('=');
    const t = find(kv.slice(0, i));
    const v = kv.slice(i + 1);
    if (t) asVal ? ((t as HTMLInputElement).value = v) : (t.textContent = v);
  });

doc.addEventListener('click', (ev: Event) => {
  const el = (ev.target as Element | null)?.closest<HTMLElement>('button, [data-cmd-row]');
  if (!el) return;
  const ds = el.dataset;
  const grp = el.closest('[role="group"]');
  if (grp && !('tog' in ds)) all('button', grp).forEach((b) => b.setAttribute('aria-pressed', String(b === el)));

  const t = ds.tog ? flip(el, `aria-${ds.tog}`) : false;
  if (ds.tog) kvApply(t ? ds.on : ds.off);
  if (ds.cls) {
    const [s, c, m] = ds.cls.split(':');
    find(s)?.classList.toggle(c, m ? (m === 'inv' ? !t : m === '1') : t);
  }
  if (ds.attr) {
    const [s, k, v] = ds.attr.split(':');
    find(s)?.setAttribute(k, v);
  }
  if (ds.panes) {
    const [k, v] = ds.panes.split(':');
    all<HTMLElement>(`[${k}]`).forEach((p) => (p.hidden = p.getAttribute(k) !== v));
  }
  if (ds.pick) pick(ds.pick, 'active', el);
  kvApply(ds.say);
  kvApply(ds.val, true);
  each(ds.en, (n) => ((n as HTMLButtonElement).disabled = false));
  each(ds.dis, (n) => ((n as HTMLButtonElement).disabled = true));
  each(ds.hide, (n) => (n.hidden = true));
  if (ds.cmd) setCmd(ds.cmd === 't' ? (cmdDrawer?.hidden ?? true) : false);
  each(ds.go, (n) => n.click());
  if (ds.note) openNote(ds.note);
  if (ds.scroll) byId(ds.scroll)?.scrollIntoView();
  if ('cmdRow' in ds) setCmd(false);

  const id = el.id;
  if (id === 'ws-toggle' && togBtn) {
    if (run) stopClk();
    else {
      run = true;
      togBtn.textContent = tpl(togBtn, 'data-on');
      if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
        tid = window.setInterval(() => {
          if (!doc.hidden && !planner?.hidden) {
            left = sw ? left + 1 : Math.max(0, left - 1);
            drawClock();
            if (!sw && left <= 0) stopClk();
          }
        }, 1000);
      }
    }
  } else if (id === 'ws-reset' || ds.preset) {
    stopClk();
    if (ds.preset) {
      sw = ds.preset === 'sw';
      full = ds.preset === '90' ? 5400 : ds.preset === '50' ? 3000 : 1500;
      const ml = byId('ws-mode-label');
      say(ml, tpl(ml, sw ? 'data-on' : 'data-off'));
    }
    left = sw ? 0 : full;
    drawClock();
  } else if (id === 'ws-log-btn') {
    const t0 = 15 + logged++ * 25;
    const span = `${clk(t0, 10)}-${clk(t0 + 25, 10)}`;
    const line = `${span} ${tpl(byId('ws-log'), 'data-tpl', '', { task: (fTask?.textContent || '').slice(0, 34) })}`;
    each('ws-log,daily-log-raw', (n) => (n.textContent += `\n- ${line}`));
    const li = mk('li', {});
    li.append(mk('code', { textContent: span }), line.slice(span.length));
    byId('daily-log-list')?.append(li);
    const today = byId('ws-heat-today');
    if (today) {
      const m = +(today.dataset.mins || 85) + 25;
      today.dataset.mins = String(m);
      if (m >= 90) today.classList.add('lvl-3');
      today.dataset.say = `ws-heat-out=${say('ws-heat-out', tpl(today, 'data-tpl', '', { m }))}`;
    }
    const q = byId('ws-quest');
    if (q) {
      const h = Math.min(5, +(q.dataset.hrs || 3.5) + 0.4);
      q.dataset.hrs = h.toFixed(1);
      say('ws-quest-txt', tpl(byId('ws-quest-txt'), 'data-tpl', '', { h: dec(h) }));
      const f = byId('ws-quest-fill');
      if (f) f.style.width = `${h * 20}%`;
    }
  } else if (ds.act === 'task' && extra) {
    openNote('weekly');
    extra.hidden = !flip(el);
    updateCounts();
  } else if ('taskState' in ds) {
    const n = (+ds.taskState! + 1) % 4;
    const tok = ' /x-'[n];
    ds.taskState = String(n);
    ds.state = tok.trim() || 'open';
    el.textContent = `[${tok}] ${(ds.states || '').split('|')[n]}`;
    syncTask('2', n > 1, tok);
  } else if (el.matches('.q-btn')) {
    const row = el.closest<HTMLElement>('.q-item');
    if (row) {
      pick('.q-item', 'now', row);
      if (row.dataset.qtitle) say(fTask, row.dataset.qtitle);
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
    const active = flip(el, 'aria-checked');
    const chip = qs<HTMLElement>(`[data-mp="${ds.mod}"]`);
    if (chip) chip.hidden = !active;
    const list = all<HTMLElement>('#modules [data-mod]').filter((s) => on(s, 'aria-checked')).map((s) => s.dataset.mod);
    const ms = byId('mod-status');
    say(ms, list.length ? tpl(ms, 'data-active', 'Active: {list}.', { list: list.join(sep) }) : tpl(ms, 'data-none', 'Active: Notes & tasks only.'));
  } else if (ds.rankPick && pairs[rankIdx]) {
    const [a, b] = pairs[rankIdx++];
    const add = (tid: string, txt: string) => {
      const box = byId(tid);
      if (!box) return;
      const em = qs<HTMLElement>('[data-empty]', box);
      if (em) em.hidden = true;
      box.append(mk('span', { className: 'kb-card', textContent: txt }));
    };
    add(ds.rankPick === 'b' ? 'rank-tb' : 'rank-ta', a);
    add(ds.rankPick === 'a' ? 'rank-tb' : 'rank-ta', b);
    showPair();
  } else if (id === 'rank-reset') {
    rankIdx = 0;
    all('.tier-list .kb-card').forEach((n) => n.remove());
    all<HTMLElement>('#lab-p-rank [data-empty]').forEach((n) => (n.hidden = false));
    showPair();
  } else if (id === 'typ-export') {
    const ts = byId('typ-status');
    say(ts, tpl(ts, 'data-tpl', 'Exported {name}.pdf offline.', { name: (byId('typ-file')?.textContent || 'Doc').split('.')[0] }));
  } else if (ds.pdfHl && !el.classList.contains('is-hl')) {
    el.classList.add('is-hl');
    const out = byId('pdf-notes');
    // The embed is the one the citation note already holds, so a renamed datasheet stays in step.
    const ref = out?.textContent?.match(/!\[\[[^\]]+\]\]/)?.[0] || '![[Inverter-Datasheet.pdf#page=3]]';
    if (out) out.textContent += `\n- "${ds.pdfHl}" ${ref}`;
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

// Deep-link activation for notes (#prod/#study/#writing/#dev), diagrams (#mech/#ind/#ctrl/#energy/#econ), and Visuals (#mindmap)
const syncHash = () => {
  const raw = location.hash.slice(1);
  if (raw === 'mindmap') {
    each('h-t3,v-t2', (n) => n.click());
    byId('workspace')?.scrollIntoView();
  } else if (/^(mech|ind|ctrl|energy|econ)$/.test(raw)) {
    each(`h-t3,v-t1,d-t-${raw === 'ctrl' ? 'control' : raw}`, (n) => n.click());
  } else if (/^(prod|study|writing|dev)$/.test(raw)) {
    each('h-t1', (n) => n.click());
    openNote(raw === 'prod' ? 'weekly' : raw);
  }
};
syncHash();
addEventListener('hashchange', syncHash);
