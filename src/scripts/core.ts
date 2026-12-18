// Shared page runtime (scroll progress, reveals, cursor glow, theme toggle, OS download links, WAI-ARIA tabs, disk proof).
// Heavy /demo and /features playground handlers live in src/scripts/demo.ts so / stays lean.

const doc = document;
const root = doc.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const darkQuery = matchMedia('(prefers-color-scheme: dark)');

const byId = (id: string) => doc.getElementById(id);
const all = <T extends Element>(sel: string, parent: ParentNode = doc) => [...parent.querySelectorAll<T>(sel)];

// 1. Scroll progress, staggered reveals, and subtle cursor spotlights
if (reducedMotion.matches || !('IntersectionObserver' in window)) {
  all('[data-reveal]').forEach((el) => el.classList.add('in'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -28px' },
  );
  all('[data-reveal]').forEach((el) => observer.observe(el));

  const updateScroll = () => {
    const maxScroll = root.scrollHeight - innerHeight;
    root.style.setProperty('--sc', maxScroll > 0 ? String(Math.min(1, Math.max(0, scrollY / maxScroll))) : '0');
  };
  addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const hero = doc.querySelector<HTMLElement>('.hero-ambient');
  const setPos = (el: HTMLElement | null, ev: PointerEvent, key: string) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty(`--${key}x`, `${ev.clientX - rect.left}px`);
    el.style.setProperty(`--${key}y`, `${ev.clientY - rect.top}px`);
  };
  let rafId = 0;
  let lastEv: PointerEvent | null = null;
  doc.addEventListener(
    'pointermove',
    (ev: PointerEvent) => {
      if (ev.pointerType === 'touch') return;
      lastEv = ev;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (!lastEv) return;
          setPos(hero, lastEv, 'h');
          setPos((lastEv.target as Element | null)?.closest<HTMLElement>('.spot') ?? null, lastEv, 'm');
        });
      }
    },
    { passive: true },
  );
}

// 2. Session-only theme toggle and detected OS download links
const themeBtn = byId('theme-btn');
if (themeBtn) {
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQuery.matches);
  const syncThemeBtn = () => {
    themeBtn.setAttribute('aria-pressed', String(isDark()));
    themeBtn.setAttribute('aria-label', `Switch to ${isDark() ? 'light' : 'dark'} theme`);
  };
  syncThemeBtn();
  darkQuery.addEventListener('change', syncThemeBtn);
  themeBtn.addEventListener('click', () => {
    if (!reducedMotion.matches) {
      root.classList.add('theming');
      setTimeout(() => root.classList.remove('theming'), 400);
    }
    root.dataset.theme = isDark() ? 'light' : 'dark';
    syncThemeBtn();
  });
}

const ua = navigator.userAgent;
const os = /Android/i.test(ua) ? 'Android' : /Win/i.test(ua) ? 'Windows' : /Linux|X11/i.test(ua) ? 'Linux' : '';
const osLower = os.toLowerCase();
all<HTMLAnchorElement>('[data-dl]').forEach((link) => {
  if (os && (link.dataset.dl || '').includes(osLower)) {
    link.textContent = `Download for ${os}`;
    link.href = `/download#${osLower}`;
  }
});
if (osLower) byId(osLower)?.classList.add('here');

// 3. Accessible WAI-ARIA tabs + deep-link #hash activation (/demo#energy, /features#visual)
const selectTabByList = (list: Element, tab: HTMLElement, focusTab: boolean | null) => {
  const tabs = all<HTMLElement>('[role="tab"]', list);
  tabs.forEach((item) => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    const panel = byId(item.getAttribute('aria-controls') || '');
    if (panel) {
      panel.hidden = !active;
      if (active && focusTab !== null) panel.classList.add('rise');
    }
  });
  if (focusTab) tab.focus();
  list.dispatchEvent(new Event('tabchange'));
};

all('[role="tablist"]').forEach((list) => {
  const tabs = all<HTMLElement>('[role="tab"]', list);
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTabByList(list, tab, false));
    tab.addEventListener('keydown', (ev: KeyboardEvent) => {
      const count = tabs.length;
      const next = ({ ArrowRight: index + 1, ArrowLeft: index - 1 + count, Home: 0, End: count - 1 } as Record<string, number>)[ev.key];
      if (next >= 0) {
        ev.preventDefault();
        selectTabByList(list, tabs[next % count], true);
      }
    });
  });
});

const activateHashTab = () => {
  const key = location.hash.slice(1);
  if (!key) return;
  const target = all<HTMLElement>('[role="tab"][data-key]').find((tab) => tab.dataset.key === key);
  const list = target?.closest('[role="tablist"]');
  if (!target || !list) return;
  selectTabByList(list, target, null);
  const section = target.closest('section');
  if (section && section !== doc.querySelector('main > section')) section.scrollIntoView();
};
activateHashTab();
addEventListener('hashchange', activateHashTab);
