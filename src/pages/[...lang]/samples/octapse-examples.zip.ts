// /samples/octapse-examples.zip (and /de/…, /it/…): every example folder in one download, one subfolder per group,
// in the page's language.
import { allEntries } from '../../../data/samples';
import { zip } from '../../../data/zip';
import { langs, type Lang } from '../../../i18n';

export const getStaticPaths = () => langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));

export function GET({ props }: { props: { lang: Lang } }) {
  return new Response(new Uint8Array(zip(allEntries(props.lang))), { headers: { 'Content-Type': 'application/zip' } });
}
