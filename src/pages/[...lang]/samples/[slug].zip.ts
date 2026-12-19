// /samples/<slug>.zip (and /de/…, /it/…): one example folder per "Folder ideas" card, built at build time in the
// page's language (src/data/samples.ts; German and Italian notes from samples/de/ and samples/it/).
import { folders } from '../../../data/folders';
import { sampleEntries } from '../../../data/samples';
import { zip } from '../../../data/zip';
import { langs, type Lang } from '../../../i18n';

export const getStaticPaths = () =>
  langs.flatMap((lang) => folders.map((f) => ({ params: { lang: lang === 'en' ? undefined : lang, slug: f.slug }, props: { f, lang } })));

export function GET({ props }: { props: { f: (typeof folders)[number]; lang: Lang } }) {
  return new Response(new Uint8Array(zip(sampleEntries(props.f, props.lang))), { headers: { 'Content-Type': 'application/zip' } });
}
