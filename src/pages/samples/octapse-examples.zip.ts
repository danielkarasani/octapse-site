// /samples/octapse-examples.zip: every example folder in one download, one subfolder per group.
import { allEntries } from '../../data/samples';
import { zip } from '../../data/zip';

export function GET() {
  return new Response(new Uint8Array(zip(allEntries())), { headers: { 'Content-Type': 'application/zip' } });
}
