// Shared runtime: scroll progress, header elevation, staggered reveals, cursor spotlights + 1px edge glow,
// unified --fx/--fy 3D tilt & magnetic buttons, theme toggle, OS download links, and WAI-ARIA tabs.

const doc = document;
const root = doc.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const darkQuery = matchMedia('(prefers-color-scheme: dark)');

const byId = (id: string) => doc.getElementById(id);
const all = <T extends Element>(sel: string, parent: ParentNode = doc) => [...parent.querySelectorAll<T>(sel)];
const setXY = (el: HTMLElement | null, a: string, va: string, b: string, vb: string) => {
  if (el) {
    el.style.setProperty(a, va);
    el.style.setProperty(b, vb);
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
if (reducedMotion.matches || !('IntersectionObserver' in window)) {
  all('[data-reveal]').forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
    { rootMargin: '0px 0px -28px' },
  );
  all('[data-reveal]').forEach((el) => io.observe(el));

  const hero = doc.querySelector<HTMLElement>('.hero-ambient');
  let prevFx: HTMLElement | null = null;
  let raf = 0;
  let last: PointerEvent | null = null;

  const setPx = (el: HTMLElement | null, k: string, ev: PointerEvent) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    setXY(el, `--${k}x`, `${ev.clientX - r.left}px`, `--${k}y`, `${ev.clientY - r.top}px`);
  };
  const clearFx = () => {
    if (prevFx) {
      setXY(prevFx, '--fx', '0', '--fy', '0');
      prevFx = null;
    }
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
        setPx(hero, 'h', last);
        setPx(t?.closest<HTMLElement>('.spot') ?? null, 'm', last);
        const fx = t?.closest<HTMLElement>('[data-tilt],[data-mag]') ?? null;
        if (prevFx && prevFx !== fx) clearFx();
        if (fx) {
          const r = fx.getBoundingClientRect();
          setXY(fx, '--fx', ((last.clientX - r.left) / r.width - 0.5).toFixed(3), '--fy', ((last.clientY - r.top) / r.height - 0.5).toFixed(3));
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
    if (!reducedMotion.matches) {
      root.classList.add('theming');
      setTimeout(() => root.classList.remove('theming'), 400);
    }
    root.dataset.theme = isDark() ? 'light' : 'dark';
    syncTheme();
  });
}

const os = /Android/i.test(navigator.userAgent) ? 'Android' : /Win/i.test(navigator.userAgent) ? 'Windows' : /Linux|X11/i.test(navigator.userAgent) ? 'Linux' : '';
const osLow = os.toLowerCase();
all<HTMLAnchorElement>('[data-dl]').forEach((link) => {
  if (os && (link.dataset.dl || '').includes(osLow)) {
    link.textContent = `Download for ${os}`;
    link.href = `/download#${osLow}`;
  }
});
if (osLow) byId(osLow)?.classList.add('here');

// 4. Accessible WAI-ARIA tabs + deep-link #hash activation (/demo#study, /demo#mech, /features#visual)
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
  const key = ({ mech: 'energy', ind: 'energy', ctrl: 'energy' } as Record<string, string>)[raw] || raw;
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
