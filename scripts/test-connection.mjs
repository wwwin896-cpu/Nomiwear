/**
 * Sanity connection test — run: node scripts/test-connection.mjs
 * No token needed for public dataset reads.
 */
const projectId = 'cow9sc92';
const dataset = 'production';
const apiVersion = '2024-01-01';

const endpoint = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`;

const queries = [
  { name: 'any document', query: '*[0...1]{_type,title}' },
  { name: 'product schema', query: 'count(*[_type=="product"])' },
  { name: 'post schema', query: 'count(*[_type=="post"])' },
];

let ok = true;
for (const q of queries) {
  try {
    const url = `${endpoint}?query=${encodeURIComponent(q.query)}`;
    const res = await fetch(url);
    const body = await res.json();
    if (res.ok && !body.error) {
      console.log(`✓ ${q.name}: ${JSON.stringify(body.result)}`);
    } else {
      ok = false;
      console.log(`✗ ${q.name}: ${body.error?.description || res.status}`);
    }
  } catch (e) {
    ok = false;
    console.log(`✗ ${q.name}: ${e.message}`);
  }
}
console.log(ok ? '\nCONNECTION OK — public data readable' : '\nPARTIAL/FAILED — see above');
