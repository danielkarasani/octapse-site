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
  // Real app screenshot placeholder gallery on /.
  'gallery-desktop': null,
  'gallery-tablet': null,
  'gallery-phone': null,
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
