// Shared runtime: scroll progress, header elevation, staggered reveals, cursor spotlights + 1px edge glow,
// unified --fx/--fy 3D tilt & magnetic buttons, theme toggle, OS download links, and WAI-ARIA tabs.

const doc = document;
const root = doc.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const darkQuery = matchMedia('(prefers-color-scheme: dark)');

const byId = (id: string) => doc.getElementById(id);
const all = <T extends Element>(s: string, p: ParentNode = doc) => [...p.querySelectorAll<T>(s)];
const rect = (el: Element) => el.getBoundingClientRect();
const sxy = (el: HTMLElement | null, k: string, a: string, b: string) => {
  if (el) {
    el.style.setProperty(`--${k}x`, a);
    el.style.setProperty(`--${k}y`, b);
  }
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

// 2. Scroll reveals + smooth pointer lighting, 3D tilt & magnetics
const reveals = all('[data-reveal],[data-scroll-lift]');
if (reduced || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
    { rootMargin: '0px 0px -28px' },
  );
  reveals.forEach((el) => io.observe(el));

  const hero = doc.querySelector<HTMLElement>('.hero-ambient');
  let prevFx: HTMLElement | null = null;
  let raf = 0;
  let last: PointerEvent | null = null;

  const setPx = (el: HTMLElement | null, k: string, ev: PointerEvent) => {
    if (!el) return;
    const r = rect(el);
    sxy(el, k, `${ev.clientX - r.left}px`, `${ev.clientY - r.top}px`);
  };
  const clearFx = () => {
    sxy(prevFx, 'f', '0', '0');
    prevFx = null;
  };

  doc.addEventListener(
    'pointermove',
    (ev: PointerEvent) => {
      if (ev.pointerType === 'touch') return;
      last = ev;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!last) return;
        const t = last.target as Element | null;
        if (hero && scrollY < innerHeight * 1.4) setPx(hero, 'h', last);
        setPx(t?.closest<HTMLElement>('.spot') ?? null, 'm', last);
        const fx = t?.closest<HTMLElement>('[data-tilt],[data-mag]') ?? null;
        if (prevFx && prevFx !== fx) clearFx();
        if (fx) {
          const r = rect(fx);
          sxy(fx, 'f', ((last.clientX - r.left) / r.width - 0.5).toFixed(3), ((last.clientY - r.top) / r.height - 0.5).toFixed(3));
        }
        prevFx = fx;
      });
    },
    { passive: true },
  );
  doc.addEventListener('pointerleave', clearFx);
  addEventListener('blur', clearFx);
}

// 3. Session-only theme toggle and detected OS download links
const themeBtn = byId('theme-btn');
if (themeBtn) {
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQuery.matches);
  const syncTheme = () => {
    themeBtn.setAttribute('aria-pressed', String(isDark()));
    themeBtn.setAttribute('aria-label', `Switch to ${isDark() ? 'light' : 'dark'} theme`);
  };
  syncTheme();
  darkQuery.addEventListener('change', syncTheme);
  themeBtn.addEventListener('click', () => {
    if (!reduced) {
      root.classList.add('theming');
      setTimeout(() => root.classList.remove('theming'), 400);
    }
    root.dataset.theme = isDark() ? 'light' : 'dark';
    syncTheme();
  });
}

const ua = navigator.userAgent;
const os = /Android/i.test(ua) ? 'Android' : /Win/i.test(ua) ? 'Windows' : /Linux|X11/i.test(ua) ? 'Linux' : '';
const osLow = os.toLowerCase();
all<HTMLAnchorElement>('[data-dl]').forEach((link) => {
  if (os && (link.dataset.dl || '').includes(osLow)) {
    link.textContent = `Download for ${os}`;
    link.href = `/download#${osLow}`;
  }
});
if (osLow) byId(osLow)?.classList.add('here');

// 4. Accessible WAI-ARIA tabs + deep-link #hash activation (/demo#study, /demo#lab-safe, /demo#planner, /features#visual)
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
  const key = location.hash.slice(1).replace(/^(mech|ind|ctrl)$/, 'energy');
  if (!key) return;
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
