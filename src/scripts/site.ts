// Site interactivity (<= 5 kB gzip, BRIEF.md §4). Zero external requests, cookies, or storage.

const d = document, root = d.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)'), dq = matchMedia('(prefers-color-scheme: dark)');
const byId = (s: string) => d.getElementById(s), q = (s: string, r: ParentNode = d) => r.querySelector<HTMLElement>(s), all = (s: string, r: ParentNode = d) => [...r.querySelectorAll<HTMLElement>(s)];
const ga = (el: Element | null, a: string) => el?.getAttribute(a), sa = (el: Element | null, a: string, v: string) => el?.setAttribute(a, v);
const cls = (el: Element | null, c: string, f?: boolean) => el?.classList.toggle(c, f), on = (t: EventTarget | null, ev: string, fn: any, o?: any) => t?.addEventListener(ev, fn, o);
const flip = (el: Element | null, a = 'aria-pressed') => { if (!el) return false; const v = ga(el, a) !== 'true'; sa(el, a, '' + v); return v; };

// 1. Scroll progress, reveals & cursor spotlights
if (calm.matches || !('IntersectionObserver' in window)) {
  all('[data-reveal]').forEach((el) => cls(el, 'in', true));
} else {
  const obs = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && (cls(x.target, 'in', true), obs.unobserve(x.target))), { rootMargin: '0px 0px -28px' });
  all('[data-reveal]').forEach((el) => obs.observe(el));
  const sc = () => { const h = root.scrollHeight - innerHeight; root.style.setProperty('--sc', h > 0 ? '' + Math.min(1, Math.max(0, scrollY / h)) : '0'); };
  on(window, 'scroll', sc, { passive: true }); sc();
  const hero = q('.hero-ambient'), xy = (el: HTMLElement | null, ev: PointerEvent, px: string, py: string) => { if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty(px, `${ev.clientX - r.left}px`); el.style.setProperty(py, `${ev.clientY - r.top}px`); };
  let raf = 0, le: PointerEvent | null = null;
  on(d, 'pointermove', (e: PointerEvent) => { if (e.pointerType !== 'touch') { le = e; raf ||= requestAnimationFrame(() => { raf = 0; xy(hero, le!, '--hx', '--hy'); xy((le!.target as Element | null)?.closest('.spot') as HTMLElement | null, le!, '--mx', '--my'); }); } }, { passive: true });
}

// 2. Theme toggle + OS download links
const tBtn = byId('theme-btn');
if (tBtn) {
  const isD = () => (root.dataset.theme ? root.dataset.theme === 'dark' : dq.matches);
  const show = () => { sa(tBtn, 'aria-pressed', '' + isD()); sa(tBtn, 'aria-label', `Switch to ${isD() ? 'light' : 'dark'} theme`); };
  show(); on(dq, 'change', show);
  on(tBtn, 'click', () => { if (!calm.matches) { cls(root, 'theming', true); setTimeout(() => cls(root, 'theming', false), 400); } root.dataset.theme = isD() ? 'light' : 'dark'; show(); });
}
const ua = navigator.userAgent, os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|Mac/i.test(ua) ? 'Apple' : /Win/i.test(ua) ? 'Windows' : /Linux|X11/i.test(ua) ? 'Linux' : '', lo = os.toLowerCase();
all('[data-dl]').forEach((b) => { if (os && os !== 'Apple' && (b.dataset.dl || '').includes(lo)) { b.textContent = `Download for ${os}`; (b as HTMLAnchorElement).href = `/download#${lo}`; } });
if (lo) cls(byId(lo), 'here', true);

// 3. WAI-ARIA tabs + #hash deep link
all('[role="tablist"]').forEach((list) => {
  const tabs = all('[role="tab"]', list);
  const sel = (tab: HTMLElement, f: boolean | null) => {
    tabs.forEach((t) => { const v = t === tab; sa(t, 'aria-selected', '' + v); t.tabIndex = v ? 0 : -1; const p = byId(ga(t, 'aria-controls') || ''); if (p) { p.hidden = !v; if (v && f !== null) cls(p, 'rise', true); } });
    if (f) tab.focus();
    list.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
  };
  tabs.forEach((t, i) => {
    on(t, 'click', () => sel(t, false));
    on(t, 'keydown', (e: KeyboardEvent) => { const n = tabs.length, k = e.key, to = k === 'ArrowRight' ? (i + 1) % n : k === 'ArrowLeft' ? (i - 1 + n) % n : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1; if (to >= 0) { e.preventDefault(); sel(tabs[to], true); } });
  });
  const w = tabs.find((t) => location.hash === `#${t.dataset.key}`);
  if (w) sel(w, null);
});

// 4. Hero Notes, Command Palette, Synced Tasks, Timer, Diagrams & Rank setup
const winPath = byId('win-path'), sideBtns = all('.side-btn[data-path]'), notePanels = all('[data-note-panel]');
const openNote = (n: string) => {
  sideBtns.forEach((b) => { const v = b.dataset.note === n; cls(b, 'active', v); if (v && winPath && b.dataset.path) winPath.textContent = b.dataset.path; });
  notePanels.forEach((p) => (p.hidden = p.dataset.notePanel !== n));
};
const cmdDraw = byId('cmd-drawer'), cmdBtn = byId('cmd-btn'), cmdIn = byId('cmd-input') as HTMLInputElement | null;
const setCmd = (v: boolean) => { if (!cmdDraw || !cmdBtn) return; cmdDraw.hidden = !v; sa(cmdBtn, 'aria-expanded', '' + v); if (v && cmdIn) { cmdIn.value = ''; all('[data-cmd-row]').forEach((r) => (r.hidden = false)); cmdIn.focus(); } };

on(byId('side-filter'), 'input', (e: Event) => {
  const s = (e.target as HTMLInputElement).value.trim().toLowerCase(); let n = 0;
  sideBtns.forEach((b) => { const m = !s || `${b.textContent} ${b.dataset.search || ''}`.toLowerCase().includes(s); b.hidden = !m; if (m) n++; });
  all('.side-group[data-group]').forEach((g) => { let x = g.nextElementSibling as HTMLElement | null, v = false; while (x?.matches('.side-btn')) { v ||= !x.hidden; x = x.nextElementSibling as HTMLElement | null; } g.hidden = !v; });
  const emp = byId('side-empty'); if (emp) emp.hidden = n > 0;
});
on(cmdIn, 'input', () => { const s = cmdIn!.value.trim().toLowerCase(); all('[data-cmd-row]').forEach((r) => (r.hidden = !!s && !(r.dataset.cmdQ || r.textContent || '').toLowerCase().includes(s))); });
on(d, 'keydown', (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && cmdDraw) { e.preventDefault(); setCmd(cmdDraw.hidden); }
  if (e.key === 'Escape' && cmdDraw && !cmdDraw.hidden) setCmd(false);
  if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement | null)?.hasAttribute('data-gnode')) { e.preventDefault(); (e.target as HTMLElement).click(); }
});

const hBoxes = all('.hero-cb') as HTMLInputElement[], hCnt = byId('hero-count'), tCnt = byId('tasks-count'), extra = byId('ws-extra-task');
const updCnt = () => {
  const c = (s: string) => [...s].filter((i) => hBoxes.some((b) => b.checked && b.dataset.task === i)).length, hs = extra && !extra.hidden ? '0124' : '012';
  if (hCnt) hCnt.textContent = `${c(hs)} of ${hs.length} tasks done`;
  if (tCnt) tCnt.textContent = `${c('0123')} of 4 tasks done`;
};
const syncTask = (t: string | undefined, chk: boolean, tok?: string) => {
  hBoxes.forEach((x) => { if (x.dataset.task === t) x.checked = chk; });
  all(`[data-src-task="${t}"]`).forEach((el) => { el.textContent = tok || (chk ? 'x' : '\u00a0'); cls(el, 'changed', true); });
  const hc = byId('hero-diff-ch'), hm = byId('hero-diff-msg');
  if (t === '1' && hc && hm) { hc.textContent = chk ? 'x' : '\u00a0'; cls(hc, 'changed', true); hm.textContent = `Updated [${chk ? 'x' : ' '}] (rest untouched).`; }
  updCnt();
};
hBoxes.forEach((cb) => on(cb, 'change', () => syncTask(cb.dataset.task, cb.checked)));

const pfCb = byId('pf-cb') as HTMLInputElement | null, pfCh = byId('pf-ch'), pfDue = byId('pf-due'), pfSt = byId('pf-status');
const syncPf = () => { if (pfSt) pfSt.textContent = `Line 5: [${pfCb?.checked ? 'x' : ' '}] @due(${pfDue?.textContent}). Rest untouched.`; };
on(pfCb, 'change', () => { if (pfCh) { pfCh.textContent = pfCb!.checked ? 'x' : '\u00a0'; cls(pfCh, 'changed', true); } syncPf(); });

const clock = byId('ws-clock'), ring = byId('ws-ring'), togBtn = byId('ws-toggle'), mLbl = byId('ws-mode-label'), p2 = byId('h-p2'), pFocus = byId('ws-focus-task');
if (clock && ring && togBtn && mLbl && p2) {
  let full = 1500, left = 1122, sw = false, run = false, tm = 0, logged = 0;
  const draw = () => { clock.firstChild!.nodeValue = `${String(left / 60 | 0).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; ring.style.strokeDashoffset = '' + 326.7 * (1 - (sw ? (left % 60) / 60 : left / full)); };
  const stop = () => { clearInterval(tm); tm = 0; run = false; togBtn.textContent = 'Start'; };
  const tick = () => { if (!d.hidden && !p2.hidden) { left = sw ? left + 1 : Math.max(0, left - 1); draw(); if (!sw && left <= 0) stop(); } };
  on(togBtn, 'click', () => { if (run) return stop(); run = true; togBtn.textContent = 'Pause'; if (!calm.matches) tm = setInterval(tick, 1000); });
  on(byId('ws-reset'), 'click', () => { stop(); left = sw ? 0 : full; draw(); });
  all('[data-preset]').forEach((b) => on(b, 'click', () => { stop(); const p = b.dataset.preset; sw = p === 'sw'; full = p === '90' ? 5400 : p === '50' ? 3000 : 1500; left = sw ? 0 : full; mLbl.textContent = sw ? 'Stopwatch' : 'Pomodoro'; draw(); }));
  on(byId('h-t1')?.parentElement || null, 'tabchange', () => { if (p2.hidden && run) stop(); });
  on(byId('ws-log-btn'), 'click', () => {
    logged++; const fmt = (m: number) => `${10 + (m / 60 | 0)}:${String(m % 60).padStart(2, '0')}`;
    const span = `${fmt(15 + (logged - 1) * 25)}-${fmt(15 + logged * 25)}`, task = (pFocus?.textContent || 'Focus').slice(0, 34), line = `\n- ${span} Note: ${task}`;
    const wl = byId('ws-log'), dl = byId('daily-log-list'), dr = byId('daily-log-raw'), ht = byId('ws-heat-today'), ho = byId('ws-heat-out'), qe = byId('ws-quest');
    [wl, dr].forEach((x) => x && (x.textContent += line));
    if (dl) { const li = d.createElement('li'); li.innerHTML = `<code>${span}</code> Note: `; li.append(task); dl.append(li); }
    if (ht && ho) { const m = Number(ht.dataset.mins || 85) + 25, msg = `Thu (today): ${m}m logged \u00b7 no streaks`; ht.dataset.mins = '' + m; ht.className = `heat-cell today ${m >= 90 ? 'lvl-3' : 'lvl-2'}`; ht.dataset.say = `ws-heat-out=${msg}`; ho.textContent = msg; }
    if (qe) { const nh = Math.min(5, +(Number(qe.dataset.hrs || 3.5) + 0.4).toFixed(1)); qe.dataset.hrs = '' + nh; const qt = byId('ws-quest-txt'), qf = byId('ws-quest-fill'); if (qt) qt.textContent = `Quest: Deep work \u00b7 ${nh.toFixed(1)} / 5.0 h`; if (qf) qf.style.width = `${(nh / 5) * 100}%`; }
  });
}

const dSt = byId('diag-stage'), dCmp = byId('diag-cmp'), dFile = byId('diag-file'), dStat = byId('diag-status'), diagSeg = q('.domain-seg');
const syncDiag = () => {
  const t = diagSeg?.querySelector<HTMLElement>('[aria-selected="true"]'); if (!t) return;
  if (dCmp && t.dataset.cmpLabel) dCmp.textContent = t.dataset.cmpLabel;
  if (dFile && t.dataset.file) dFile.textContent = t.dataset.file;
  if (dStat) dStat.textContent = (ga(dCmp, 'aria-pressed') === 'true' ? t.dataset.stCmp : t.dataset.stBase) || '';
};
on(diagSeg, 'tabchange', syncDiag);

let rIdx = 0, kbIdx = 0;
const ra0 = byId('rank-ta')?.innerHTML || '', rb0 = byId('rank-tb')?.innerHTML || '';
const pairs = (byId('lab-p-rank')?.dataset.pairs || '').split(';').map((s) => s.split('|'));
const setRank = () => {
  const p = pairs[rIdx], ra = byId('rank-a'), rb = byId('rank-b'), rs = byId('rank-step'), ro = byId('rank-out');
  if (ra && rb && rs) p ? (rs.textContent = `Pair ${rIdx + 1}/${pairs.length}: Pick priority`, ra.textContent = p[0], rb.textContent = p[1]) : (rs.textContent = 'Ranking complete: Tiers saved', ro && (ro.textContent = 'Ordered inside order file.'));
};

// 5. Unified Click Delegation: Declarative Runner + Algorithmic Handlers
on(d, 'click', (e: Event) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>('button, [data-gnode]');
  if (!el) return;
  const ds = el.dataset, scope = el.closest<HTMLElement>('.mini'), sc = scope || d, has = (a: string) => el.hasAttribute(a);
  const res = (s: string) => (s === '.mini' ? scope : s[0] === '[' || s[0] === '.' ? q(s, sc) : byId(s));
  const setKV = (s: string, fn: (t: HTMLElement, v: string) => void) => s.split('||').forEach((kv) => { const i = kv.indexOf('='), t = res(kv.slice(0, i)); if (t) fn(t, kv.slice(i + 1)); });
  const doIds = (s: string | undefined, fn: (x: any) => void) => s?.split(',').forEach((i) => { const x = byId(i); if (x) fn(x); });

  const grp = el.closest('[role="group"]');
  if (grp && !has('data-tog')) all('button', grp).forEach((x) => sa(x, 'aria-pressed', '' + (x === el)));

  let onv = false;
  if (ds.tog) {
    onv = flip(el, ds.tog === 'checked' ? 'aria-checked' : 'aria-pressed');
    const s = onv ? ds.on : ds.off; if (s) setKV(s, (t, v) => (t.textContent = v));
  }
  if (ds.cls) { const [t, c, m] = ds.cls.split(':'); cls(res(t), c, m === '1' ? true : m === '0' ? false : m === 'inv' ? !onv : onv); }
  if (ds.attr) { const [t, a, v] = ds.attr.split(':'); sa(res(t), a, v); }
  if (ds.panes) { const [a, v] = ds.panes.split(':'); all(`[${a}]`, sc).forEach((p) => (p.hidden = ga(p, a) !== v)); }
  if (ds.pick) all(ds.pick, sc).forEach((x) => cls(x, 'active', x === el));
  if (ds.say) setKV(ds.say, (t, v) => (t.textContent = v));
  if (ds.val) setKV(ds.val, (t, v) => ((t as HTMLInputElement).value = v));
  if (ds.cyc) { const ps = ds.cyc.split('|'), t = res(ps[0]), i = Number(ds.cyci || 0); ds.cyci = '' + (i + 1); if (t) t.textContent = ps[1 + (i % (ps.length - 1))]; }
  doIds(ds.en, (x) => (x.disabled = false));
  doIds(ds.dis, (x) => (x.disabled = true));
  if (ds.hide && byId(ds.hide)) byId(ds.hide)!.hidden = true;
  if (ds.cmd) setCmd(ds.cmd === 't' ? (cmdDraw?.hidden ?? true) : false);
  doIds(ds.go, (x) => x.click());
  if (ds.note) openNote(ds.note);
  if (ds.scroll) { const t = byId(ds.scroll), det = t?.closest<HTMLDetailsElement>('details'); if (det) det.open = true; t?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' }); }
  if (has('data-cmd-row')) setCmd(false);

  if (ds.act === 'task' && extra) { openNote('weekly'); extra.hidden = !flip(el); updCnt(); }
  else if (has('data-task-state')) {
    const s = (Number(ds.taskState) + 1) % 4, t = ' /x-'[s];
    ds.taskState = '' + s; ds.state = t.trim() || 'open';
    el.textContent = `[${t}] ${'Open,In progress,Done,Dropped'.split(',')[s]}`;
    syncTask('2', s > 1, t);
  } else if (el.classList.contains('q-btn')) {
    const r = el.closest<HTMLElement>('.q-item');
    if (r) { all('.q-item').forEach((x) => cls(x, 'now', x === r)); if (pFocus && r.dataset.qtitle) pFocus.textContent = r.dataset.qtitle; }
  } else if (ds.qmove) {
    const r = el.closest('.q-item'), qL = byId('q-list'), sib = ds.qmove < '0' ? r?.previousElementSibling : r?.nextElementSibling;
    if (r && qL && sib) ds.qmove < '0' ? qL.insertBefore(r, sib) : qL.insertBefore(sib, r);
  } else if (el.id === 'diag-cmp') { cls(dSt, 'show-cmp', flip(el)); syncDiag(); }
  else if (ds.mod) {
    const g = flip(el, 'aria-checked'), p = q(`[data-mp="${ds.mod}"]`), box = scope || el.closest('.modules-box')!;
    if (p) p.hidden = !g;
    const sw = all('[data-mod]', box), a = sw.filter((x) => ga(x, 'aria-checked') === 'true').map((x) => x.dataset.mod), o = q('[data-mod-out]', box);
    if (o) o.textContent = a.length ? `Active: ${a.join(', ')} (${sw.length - a.length} off).` : 'Active: Notes & tasks only (optional modules off).';
  } else if (el.id === 'pf-due-btn') {
    const f = flip(el); el.textContent = f ? 'Fri' : 'Today'; if (pfDue) { pfDue.textContent = f ? '2026-12-19' : '2026-12-17'; cls(pfDue, 'changed', true); } syncPf();
  } else if ((has('data-kb') || ds.kbAdd) && scope) {
    const ord = ['next', 'doing', 'done'], nxt = has('data-kb') ? ord[(ord.indexOf(el.closest<HTMLElement>('[data-col]')?.dataset.col || '') + 1) % 3] : 'next', nc = q(`[data-col="${nxt}"]`, scope);
    let card = el;
    if (ds.kbAdd) { const it = ds.kbAdd.split('|'); card = d.createElement('button'); card.type = 'button'; card.className = 'kb-card'; card.dataset.kb = ''; card.textContent = it[kbIdx++ % it.length]; }
    if (nc) { nc.append(card); cls(card, 'struck', nxt === 'done'); all('[data-col]', scope).forEach((c) => { const k = q('[data-col-count]', c); if (k) k.textContent = '' + all('[data-kb]', c).length; }); const o = q('[data-kb-out]', scope); if (o) o.textContent = ds.kbAdd ? `Added "${card.textContent}".` : `Moved "${card.textContent}" -> #status/${nxt}.`; }
  } else if (has('data-eisen')) { const done = cls(el, 'done'), o = q('[data-kb-out]', sc); if (o) o.textContent = `${q('strong', el)?.textContent}: ${q('span', el)?.textContent} (${done ? 'done' : 'open'}).`; }
  else if (has('data-gnode')) { const g = ds.gnode || ''; sc.querySelectorAll<SVGElement>('[data-pair]').forEach((ed) => cls(ed, 'on', (ed.dataset.pair || '').split(',').includes(g))); }
  else if (ds.rankPick) {
    const p = pairs[rIdx], s = ds.rankPick, add = (id: string, tx: string) => { const x = d.createElement('span'); x.className = 'kb-card'; x.textContent = tx; byId(id)?.append(x); };
    if (p) { add(s === 'b' ? 'rank-tb' : 'rank-ta', p[0]); add(s === 'a' ? 'rank-tb' : 'rank-ta', p[1]); rIdx++; setRank(); }
  } else if (el.id === 'rank-reset') {
    rIdx = 0; const ta = byId('rank-ta'), tb = byId('rank-tb'); if (ta) ta.innerHTML = ra0; if (tb) tb.innerHTML = rb0; setRank();
  } else if (el.id === 'typ-export') {
    const ts = byId('typ-status'), fn = (byId('typ-file')?.textContent || 'Doc.typ').split(' ')[0].replace('.typ', '.pdf'); if (ts) ts.textContent = `Exported ${fn} offline via Typst.`;
  } else if (ds.pdfHl && !el.classList.contains('is-hl')) {
    cls(el, 'is-hl', true); const pn = byId('pdf-notes'); if (pn) pn.textContent += `\n- "${ds.pdfHl}" ![[Inverter-Datasheet.pdf#page=3]]`;
  } else if (el.id === 'qc-add') { const qi = byId('qc-input') as HTMLInputElement | null, ql = byId('qc-log'), v = qi?.value.trim(); if (ql && v) { ql.textContent += `\n- 22:45 ${v}`; if (qi) qi.value = ''; } }
});
