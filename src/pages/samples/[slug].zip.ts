// /samples/<slug>.zip: one example folder per "Folder ideas" card, built at build time (src/data/samples.ts).
import { folders } from '../../data/folders';
import { sampleEntries } from '../../data/samples';
import { zip } from '../../data/zip';

export const getStaticPaths = () => folders.map((f) => ({ params: { slug: f.slug }, props: { f } }));

export function GET({ props }: { props: { f: (typeof folders)[number] } }) {
  return new Response(new Uint8Array(zip(sampleEntries(props.f))), { headers: { 'Content-Type': 'application/zip' } });
}
