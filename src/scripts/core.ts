// Shared lean runtime (§8: console greeting): scroll progress, header elevation, calm reveals, Simple/Expert toggle and theme switch
// (both remembered for this tab only, see `remember`), OS download links, WAI-ARIA tabs with #hash activation, and (§6) pointer effects:
// cursor glow, card spotlights ([data-spot] > *) and endframe parallax. §6 runs only for a fine pointer
// without reduced motion, writes CSS variables once per frame, and never blocks scrolling (passive listener).

const doc = document;
const root = doc.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const darkQuery = matchMedia('(prefers-color-scheme: dark)');

const byId = (id: string) => doc.getElementById(id);
const all = <T extends Element>(s: string, p: ParentNode = doc) => [...p.querySelectorAll<T>(s)];

// The theme and Simple/Expert choices follow the visitor from page to page in the same tab. They live in
// window.name: tab memory, never written to disk, gone when the tab closes, and cleared by the browser when
// the tab moves to another site. No cookies, no localStorage, no sessionStorage (BRIEF.md §4).
// Base.astro's inline head script reads the same "octapse:t=<theme>;m=<mode>" string before first paint;
// a trailing ";h=0" means the language hint (§7) is done for this tab.
let hintDone = /^octapse:.*;h=0$/.test(window.name);
const remember = () => {
  window.name = `octapse:t=${root.dataset.theme || ''};m=${root.dataset.mode === 'expert' ? 'expert' : 'simple'}${hintDone ? ';h=0' : ''}`;
};

// 1. Scroll progress + sticky header state
const head = byId('top');
const onScroll = () => {
  head?.classList.toggle('scrolled', scrollY > 8);
  const max = root.scrollHeight - innerHeight;
  root.style.setProperty('--sc', max > 0 ? String(Math.min(1, Math.max(0, scrollY / max))) : '0');
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 2. Calm scroll reveals
const reveals = all('[data-reveal]');
if (reduced || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
    { rootMargin: '0px 0px -24px' },
  );
  reveals.forEach((el) => io.observe(el));
}

// 3. Simple <-> Expert mode switch (header buttons; the hero hint names the current view)
const modeBtns = all<HTMLButtonElement>('[data-mode-btn]');
const modeHint = byId('mode-hint');
const setMode = (mode: 'simple' | 'expert') => {
  root.dataset.mode = mode;
  modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeBtn === mode)));
  if (modeHint) {
    // Both texts come from the page in its language (data-simple / data-expert on #mode-hint).
    modeHint.textContent = (mode === 'expert' ? modeHint.dataset.expert : modeHint.dataset.simple) || modeHint.textContent;
  }
  all(`[data-reveal].only-${mode}, .only-${mode} [data-reveal]`).forEach((el) => el.classList.add('in'));
};
modeBtns.forEach((b) =>
  b.addEventListener('click', () => {
    setMode(b.dataset.modeBtn === 'expert' ? 'expert' : 'simple');
    remember();
  }),
);
if (root.dataset.mode === 'expert') setMode('expert'); // restored by the head script: sync buttons and hint

// 3b. Language pickers (header and footer): native <details>; Escape or a click outside closes one, and Escape
// returns focus to its button.
all<HTMLDetailsElement>('.lang-pick').forEach((pick) => {
  doc.addEventListener('click', (ev) => { if (pick.open && !pick.contains(ev.target as Node)) pick.open = false; });
  pick.addEventListener('keydown', (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && pick.open) { pick.open = false; pick.querySelector('summary')?.focus(); }
  });
});

// 3c. Phone menu row: it scrolls sideways, so the current page's item is brought into view and an edge fades
// where more items are hidden.
const navEl = doc.querySelector<HTMLElement>('.site-head nav');
if (navEl) {
  const edges = () => {
    const max = navEl.scrollWidth - navEl.clientWidth;
    navEl.classList.toggle('fade-l', navEl.scrollLeft > 2);
    navEl.classList.toggle('fade-r', navEl.scrollLeft < max - 2);
  };
  const cur = navEl.querySelector<HTMLElement>('[aria-current="page"]');
  if (cur && navEl.scrollWidth > navEl.clientWidth) {
    const n = navEl.getBoundingClientRect(), c = cur.getBoundingClientRect();
    navEl.scrollLeft += c.left - n.left - (n.width - c.width) / 2;
  }
  edges();
  navEl.addEventListener('scroll', edges, { passive: true });
  addEventListener('resize', edges, { passive: true });
}

// 4. Theme toggle (remembered for this tab) and detected OS download links
const themeBtn = byId('theme-btn');
if (themeBtn) {
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQuery.matches);
  const syncTheme = () => {
    themeBtn.setAttribute('aria-pressed', String(isDark()));
    // Labels in the page's language, from the header (data-to-dark / data-to-light).
    themeBtn.setAttribute('aria-label', (isDark() ? themeBtn.dataset.toLight : themeBtn.dataset.toDark) || '');
  };
  syncTheme();
  darkQuery.addEventListener('change', syncTheme);
  themeBtn.addEventListener('click', () => {
    if (!reduced) {
      root.classList.add('theming');
      setTimeout(() => root.classList.remove('theming'), 350);
    }
    root.dataset.theme = isDark() ? 'light' : 'dark';
    syncTheme();
    remember();
  });
}

const ua = navigator.userAgent;
// An iPad calls itself a Mac; only it has a touch screen.
const ios = /iPhone|iPad/i.test(ua) || (/Mac/i.test(ua) && navigator.maxTouchPoints > 1);
const os = ios ? '' : /Android/i.test(ua) ? 'Android' : /Win/i.test(ua) ? 'Windows' : /Mac/i.test(ua) ? 'macOS' : /Linux|X11/i.test(ua) ? 'Linux' : '';
const osLow = os.toLowerCase();
all<HTMLAnchorElement>('[data-dl]').forEach((link) => {
  if (os && (link.dataset.dl || '').includes(osLow)) {
    // "Download for Linux" in the page's language (data-dl-label from ActionPair); stays on the page's own download page.
    link.textContent = (link.dataset.dlLabel || 'Download for {os}').replace('{os}', os);
    link.href = `${new URL(link.href).pathname}#${osLow}`;
  }
});
byId(ios ? 'ios' : osLow || '-')?.classList.add('here');

// 5. Accessible WAI-ARIA tabs + deep-link #hash activation
const selectTab = (list: Element, tab: HTMLElement, focus: boolean | null) => {
  all<HTMLElement>('[role="tab"]', list).forEach((item) => {
    const on = item === tab;
    item.setAttribute('aria-selected', String(on));
    item.tabIndex = on ? 0 : -1;
    const panel = byId(item.getAttribute('aria-controls') || '');
    if (panel) {
      panel.hidden = !on;
      if (on && focus !== null) panel.classList.add('rise');
    }
  });
  if (focus) tab.focus();
  list.dispatchEvent(new Event('tabchange'));
};

all('[role="tablist"]').forEach((list) => {
  const tabs = all<HTMLElement>('[role="tab"]', list);
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(list, tab, false));
    tab.addEventListener('keydown', (ev: KeyboardEvent) => {
      const n = tabs.length;
      const next = ({ ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 } as Record<string, number>)[ev.key];
      if (next >= 0) {
        ev.preventDefault();
        selectTab(list, tabs[next % n], true);
      }
    });
  });
});

const onHash = () => {
  const raw = location.hash.slice(1);
  if (!raw) return;
  const key = raw.replace(/^(mech|ind|ctrl)$/, 'energy');
  const tab = all<HTMLElement>('[role="tab"][data-key]').find((t) => t.dataset.key === key);
  const list = tab?.closest('[role="tablist"]');
  if (tab && list) {
    selectTab(list, tab, null);
    const sec = tab.closest('section');
    if (sec && sec !== doc.querySelector('main > section')) sec.scrollIntoView();
  }
};
onHash();
addEventListener('hashchange', onHash);

// 6. Pointer effects (decoration only; CSS in ambient.css, folders.css, endframe.css)
const glow = byId('glow');
if (glow && !reduced && matchMedia('(pointer: fine)').matches) {
  let x = 0, y = 0, target: Element | null = null, queued = false;
  const paint = () => {
    queued = false;
    glow.style.transform = `translate3d(${x}px,${y}px,0)`;
    const card = target?.closest<HTMLElement>('[data-spot] > *');
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${x - r.left}px`);
      card.style.setProperty('--y', `${y - r.top}px`);
    }
    const end = target?.closest<HTMLElement>('.endframe');
    if (end) {
      const r = end.getBoundingClientRect();
      end.style.setProperty('--px', ((x - r.left) / r.width * 2 - 1).toFixed(3));
      end.style.setProperty('--py', ((y - r.top) / r.height * 2 - 1).toFixed(3));
    }
  };
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY; target = e.target as Element;
    glow.classList.add('on');
    if (!queued) (queued = true), requestAnimationFrame(paint);
  }, { passive: true });
  root.addEventListener('pointerleave', () => glow.classList.remove('on'));
}

// 7. Language hint (LangHint.astro): offer this page in the first browser language the site has, unless the
// page is already in it. Traditional Chinese (zh-TW, zh-HK, zh-Hant) is not offered the Simplified pages.
// Following the hint, hiding it, or choosing a language in the header or footer ends it for this tab.
const hint = byId('lang-hint');
if (hint && !hintDone) {
  type Offer = { h: string; t: string; x: string; g: string };
  const offers: Record<string, Offer> = JSON.parse(hint.dataset.offers || '{}');
  const siteLang = (tag: string) => {
    const t = tag.toLowerCase();
    return t.startsWith('zh') ? (/hant|-tw|-hk|-mo/.test(t) ? '' : 'zh') : t in offers ? t : t.split('-')[0];
  };
  const want = (navigator.languages || [navigator.language]).map(siteLang).find((l) => l === hint.dataset.lang || l in offers);
  const offer = want && want !== hint.dataset.lang ? offers[want] : undefined;
  const done = () => { hintDone = true; remember(); };
  if (offer) {
    const a = byId('lang-hint-a') as HTMLAnchorElement;
    const x = byId('lang-hint-x');
    a.href = offer.h; a.textContent = offer.t; a.lang = offer.g; a.hreflang = offer.g;
    x?.setAttribute('aria-label', offer.x);
    x?.setAttribute('lang', offer.g);
    x?.addEventListener('click', () => { hint.hidden = true; done(); });
    a.addEventListener('click', done);
    hint.hidden = false;
  }
  all<HTMLAnchorElement>('a[hreflang]').forEach((l) => l.addEventListener('click', done));
}

// 8. Console greeting (an easter egg, BRIEF.md "Eggs"): for whoever opens the developer tools. Octapse keeps notes
// as plain Markdown, and so does the site: it names this page's Markdown twin (scripts/make-md.mjs), which
// Base.astro announces as <link rel="alternate" type="text/markdown">, with the line in the page's language in
// data-say (src/i18n/strings/greeting.ts), so no other language ships in the script. Plain text, nothing else runs.
const twin = doc.querySelector<HTMLLinkElement>('link[rel="alternate"][type="text/markdown"]');
if (twin) {
  const line = twin.dataset.say || '';
  console.info(`%cOctapse%c${line.replace(/^Octapse/, '')}\n${twin.href}`, 'font-weight:700', '');
}
