// Interactive widget runtime loaded exclusively on /features (FeatureTabs cards: hints, Kanban, Eisenhower, graph, modules, atomic save).
// Holds no words: the texts it writes come from data-* attributes in the page's language (FeatureTabs.astro,
// src/i18n/strings/features.ts); {x}, {n} and {col} are filled in here. The English fallbacks are for safety only.

const doc = document;
const qs = <T extends Element>(sel: string, parent: ParentNode = doc) => parent.querySelector<T>(sel);
const all = <T extends Element>(sel: string, parent: ParentNode = doc) => [...parent.querySelectorAll<T>(sel)];
const setText = (el: Element | null, text: string) => {
  if (el) el.textContent = text;
};
// List separator of the page's language: Chinese joins names with 、, every other language with a comma.
const sep = /^(zh|ja)/.test(doc.documentElement.lang) ? '、' : ', ';
const fill = (tpl: string, v: Record<string, string>) => tpl.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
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
    const out = qs<HTMLElement>('[data-mod-out]', box);
    const words: DOMStringMap = out?.dataset ?? {};
    setText(
      out,
      active.length
        ? fill(words.tpl || 'Active: {x} ({n} off).', { x: active.join(sep), n: String(allSw.length - active.length) })
        : words.none || 'Active: Notes & tasks only (optional modules off).',
    );
  } else if (('kb' in ds || ds.kbAdd) && mini) {
    const cols = ['next', 'doing', 'done'];
    const cur = el.closest<HTMLElement>('[data-col]')?.dataset.col || '';
    const next = 'kb' in ds ? cols[(cols.indexOf(cur) + 1) % 3] : 'next';
    const colEl = qs<HTMLElement>(`[data-col="${next}"]`, mini);
    const opts = ds.kbAdd?.split('|');
    const card = opts ? Object.assign(doc.createElement('button'), { type: 'button', className: 'kb-card', textContent: opts[kbIdx++ % opts.length] }) : el;
    if (opts) card.dataset.kb = '';
    if (colEl) {
      colEl.append(card);
      card.classList.toggle('struck', next === 'done');
      all('[data-col]', mini).forEach((c) => setText(qs('[data-col-count]', c), String(all('[data-kb]', c).length)));
      const out = qs<HTMLElement>('[data-kb-out]', mini);
      const words: DOMStringMap = out?.dataset ?? {};
      const x = card.textContent || '';
      setText(out, ds.kbAdd ? fill(words.added || 'Added "{x}".', { x }) : fill(words.moved || 'Moved "{x}" to {col}.', { x, col: colEl.dataset.name || next }));
    }
  } else if ('eisen' in ds) {
    const done = el.classList.toggle('done');
    const out = qs<HTMLElement>('[data-kb-out]', scope);
    const state = (done ? out?.dataset.done : out?.dataset.open) || (done ? 'done' : 'open');
    setText(out, `${qs('strong', el)?.textContent}: ${qs('span', el)?.textContent} (${state}).`);
  } else if ('gnode' in ds) {
    const key = ds.gnode || '';
    all<SVGElement>('[data-pair]', scope).forEach((e) => e.classList.toggle('on', (e.dataset.pair || '').split(',').includes(key)));
  }
});

// The comparison table scrolls sideways on a phone: its right edge fades while more columns are hidden. The
// observer also covers the Simple/Expert switch, which shows a table that had no size before.
all<HTMLElement>('.table-wrap').forEach((wrap) => {
  const edge = () => wrap.classList.toggle('fade-r', wrap.scrollLeft < wrap.scrollWidth - wrap.clientWidth - 2);
  wrap.addEventListener('scroll', edge, { passive: true });
  new ResizeObserver(edge).observe(wrap);
});
