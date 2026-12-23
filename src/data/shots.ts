// Screenshot and video slots. Each slot shows its placeholder or drawn preview until a real capture
// from the showcase vault (owner decision O-40) is set here. Put files in public/shots/ and give the exact
// pixel size, so the layout never jumps. Rules: DESIGN_SYSTEM.md §7.

export type Shot = {
  src: string; // e.g. '/shots/gallery-desktop-light.webp'
  srcDark?: string; // optional dark-theme capture, shown when the page is dark
  width: number;
  height: number;
  alt: string; // what the picture shows, in one sentence
};

export type Video = {
  src: string; // e.g. '/shots/trailer.mp4' (served from the site's own domain)
  poster: string;
  captions: string; // .vtt file
  transcript: string; // link to a text version
  width: number;
  height: number;
};

export const shots: Record<string, Shot | null> = {
  // Homepage hero previews (Simple and Expert modes).
  'hero-simple': null,
  'hero-expert': null,
  // EDIT: screenshots on the home page. The frames stay until a picture is set. To add one: put the file in
  // public/shots/, delete the null line, delete the two slashes of the line below it, and set the real size and text.
  'gallery-desktop': null,
  // 'gallery-desktop': { src: '/shots/gallery-desktop-light.webp', srcDark: '/shots/gallery-desktop-dark.webp', width: 1600, height: 1000, alt: 'What the picture shows, in one sentence' },
  'gallery-tablet': null,
  // 'gallery-tablet': { src: '/shots/gallery-tablet-light.webp', srcDark: '/shots/gallery-tablet-dark.webp', width: 1200, height: 1600, alt: 'What the picture shows, in one sentence' },
  'gallery-phone': null,
  // 'gallery-phone': { src: '/shots/gallery-phone-light.webp', srcDark: '/shots/gallery-phone-dark.webp', width: 1080, height: 2340, alt: 'What the picture shows, in one sentence' },
  // Legacy hero / feature tabs slots on /features and /demo.
  'hero-notes': null,
  'hero-planner': null,
  'hero-visual': null,
  'feature-notes': null,
  'feature-tasks': null,
  'feature-visual': null,
  'feature-local': null,
};

export const trailer: Video | null = null;
