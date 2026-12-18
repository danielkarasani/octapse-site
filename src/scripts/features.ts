// Interactive widget runtime loaded exclusively on /features (FeatureTabs cards: hints, Kanban, Eisenhower, graph, modules, atomic save).

const doc = document;
const qs = <T extends Element>(sel: string, parent: ParentNode = doc) => parent.querySelector<T>(sel);
const all = <T extends Element>(sel: string, parent: ParentNode = doc) => [...parent.querySelectorAll<T>(sel)];
const setText = (el: Element | null, text: string) => {
  if (el) el.textContent = text;
};
const isOn = (el: Element | null, attr = 'aria-pressed') => el?.getAttribute(attr) === 'true';
const flip = (el: Element | null, attr = 'aria-pressed') => {
  if (!el) return false;
  const next = !isOn(el, attr);
  el.setAttribute(attr, String(next));
  return next;
};

let kbIdx = 0;

doc.addEventListener('keydown', (ev: KeyboardEvent) => {
  const target = ev.target as HTMLElement | null;
  if ((ev.key === 'Enter' || ev.key === ' ') && target?.dataset?.gnode !== undefined) {
    ev.preventDefault();
    target.click();
  }
});

doc.addEventListener('click', (ev: Event) => {
  const el = (ev.target as Element | null)?.closest<HTMLElement>('button, [data-gnode]');
  if (!el) return;

  const ds = el.dataset;
  const mini = el.closest<HTMLElement>('.mini');
  const scope: ParentNode = mini || doc;
  const find = (sel: string) => (sel === '.mini' ? mini : doc.getElementById(sel) || qs<HTMLElement>(sel, scope));

  const grp = el.closest('[role="group"]');
  if (grp && !('tog' in ds)) all('button', grp).forEach((b) => b.setAttribute('aria-pressed', String(b === el)));

  let tog = false;
  if (ds.tog) tog = flip(el, ds.tog === 'checked' ? 'aria-checked' : 'aria-pressed');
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
    all<HTMLElement>(`[${k}]`, scope).forEach((p) => (p.hidden = p.getAttribute(k) !== v));
  }
  if (ds.pick) all(ds.pick, scope).forEach((n) => n.classList.toggle('active', n === el));
  ds.say?.split('||').forEach((kv) => {
    const i = kv.indexOf('=');
    setText(find(kv.slice(0, i)), kv.slice(i + 1));
  });
  if (ds.cyc) {
    const [sel, ...opts] = ds.cyc.split('|');
    const i = +(ds.cyci || 0);
    ds.cyci = String(i + 1);
    setText(find(sel), opts[i % opts.length]);
  }

  if (ds.mod) {
    flip(el, 'aria-checked');
    const box = el.closest('.mini') || doc;
    const allSw = all<HTMLElement>('[data-mod]', box);
    const active = allSw.filter((s) => isOn(s, 'aria-checked')).map((s) => s.dataset.mod);
    setText(
      qs('[data-mod-out]', box),
      active.length ? `Active: ${active.join(', ')} (${allSw.length - active.length} off).` : 'Active: Notes & tasks only (optional modules off).',
    );
  } else if (('kb' in ds || ds.kbAdd) && mini) {
    const cols = ['next', 'doing', 'done'];
    const names: Record<string, string> = { next: 'To do', doing: 'Doing', done: 'Done' };
    const cur = el.closest<HTMLElement>('[data-col]')?.dataset.col || '';
    const next = 'kb' in ds ? cols[(cols.indexOf(cur) + 1) % 3] : 'next';
    const colEl = qs(`[data-col="${next}"]`, mini);
    const opts = ds.kbAdd?.split('|');
    const card = opts ? Object.assign(doc.createElement('button'), { type: 'button', className: 'kb-card', textContent: opts[kbIdx++ % opts.length] }) : el;
    if (opts) card.dataset.kb = '';
    if (colEl) {
      colEl.append(card);
      card.classList.toggle('struck', next === 'done');
      all('[data-col]', mini).forEach((c) => setText(qs('[data-col-count]', c), String(all('[data-kb]', c).length)));
      setText(qs('[data-kb-out]', mini), ds.kbAdd ? `Added "${card.textContent}".` : `Moved "${card.textContent}" to ${names[next]}.`);
    }
  } else if ('eisen' in ds) {
    const done = el.classList.toggle('done');
    setText(qs('[data-kb-out]', scope), `${qs('strong', el)?.textContent}: ${qs('span', el)?.textContent} (${done ? 'done' : 'open'}).`);
  } else if ('gnode' in ds) {
    const key = ds.gnode || '';
    all<SVGElement>('[data-pair]', scope).forEach((e) => e.classList.toggle('on', (e.dataset.pair || '').split(',').includes(key)));
  }
});
