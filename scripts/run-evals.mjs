/**
 * Runs the documentation eval suite: the questions in evals/*.yml against the
 * documentation as it is about to be published.
 *
 * What it checks is retrieval, the stage every answer depends on. For each
 * question it searches the documentation with the same BM25 retriever the
 * Documentation Assistant uses, takes the top passages, and asserts that the
 * facts an answer needs are among them. If a fact cannot be retrieved, no model
 * downstream can put it back.
 *
 * Two corpora:
 *   api     the API reference, read from the built HTML in build/api/
 *   guides  the five product guides, from the Documentation Assistant's corpus
 *
 * Usage:
 *   npm run build && npm run evals
 *
 * Writes build/evals/report.json, which the RAG Evaluation page displays, and a
 * Markdown summary to $GITHUB_STEP_SUMMARY when it runs in GitHub Actions.
 * Exits with code 1 if any case fails that is not marked as a known failure.
 */
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import {buildIndex, search} from '../src/components/DocsAssistant/retrieval.js';

const ROOT = process.cwd();
const BUILD = path.join(ROOT, 'build');
const EVALS_DIR = path.join(ROOT, 'evals');
const TOP_K = 3;
const MAX_CHARS = 950;

// ── API corpus: built HTML, split on headings ────────────────────────────────

const ENTITIES = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#x27': "'", '#39': "'"};

function decode(text) {
  return text.replace(/&(#x27|#39|amp|lt|gt|quot|apos|nbsp);/g, (_, e) => ENTITIES[e]);
}

function stripTags(html) {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

/** Split a long section on sentence boundaries, never mid-sentence. */
function splitLong(text) {
  if (text.length <= MAX_CHARS) return [text];
  const parts = [];
  let current = '';
  text.split(/(?<=[.!?])\s+/).forEach((sentence) => {
    if (current && (current + ' ' + sentence).length > MAX_CHARS) {
      parts.push(current);
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  });
  if (current) parts.push(current);
  return parts;
}

function apiCorpus() {
  const dir = path.join(BUILD, 'api');
  if (!fs.existsSync(dir)) {
    throw new Error('build/api not found. Run `npm run build` before `npm run evals`.');
  }
  const chunks = [];
  fs.readdirSync(dir)
    .filter((f) => f.endsWith('.html') && f !== 'specification.html')
    .forEach((file) => {
      const page = `api/${file.replace(/\.html$/, '')}`;
      let html = fs.readFileSync(path.join(dir, file), 'utf8');
      // Only the page body: from the main wrapper to the footer.
      const start = html.indexOf('main-wrapper');
      const end = html.lastIndexOf('<footer');
      if (start === -1 || end === -1) throw new Error(`${file}: page structure not recognized`);
      html = html.slice(html.lastIndexOf('<', start), end);
      html = html
        .replace(/<script[\s\S]*?<\/script>/g, '')
        .replace(/<style[\s\S]*?<\/style>/g, '')
        .replace(/<svg[\s\S]*?<\/svg>/g, '')
        .replace(/<nav[\s\S]*?<\/nav>/g, '')
        .replace(/<aside[\s\S]*?<\/aside>/g, '');

      const title = stripTags((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || page);
      const pieces = html.split(/(?=<h[23][\s>])/);
      pieces.forEach((piece, i) => {
        const headingMatch = piece.match(/^<h[23][^>]*>([\s\S]*?)<\/h[23]>/);
        const heading = headingMatch ? stripTags(headingMatch[1]) : title;
        const body = stripTags(headingMatch ? piece.slice(headingMatch[0].length) : piece);
        if (!body) return;
        splitLong(body).forEach((text, j) => {
          chunks.push({id: `${page}#${i}.${j}`, doc: page, heading, text});
        });
      });
    });
  return chunks;
}

function guidesCorpus() {
  const file = path.join(ROOT, 'src', 'components', 'DocsAssistant', 'corpus.generated.json');
  return JSON.parse(fs.readFileSync(file, 'utf8')).map((c) => ({
    ...c,
    // Headings of split sections carry "(2/3)"; the eval refers to the section.
    heading: c.heading.replace(/\s*\(\d+\/\d+\)$/, ''),
    doc: c.slug,
  }));
}

// ── Running a case ───────────────────────────────────────────────────────────

function lower(s) {
  return s.toLowerCase();
}

function runCase(testCase, index) {
  const {results} = search(testCase.question, index);
  const top = results.slice(0, TOP_K);
  const haystack = lower(top.map((r) => `${r.chunk.heading} ${r.chunk.text}`).join(' \n '));
  const expects = testCase.expects || {};
  const problems = [];

  (expects.must_contain || []).forEach((fact) => {
    if (!haystack.includes(lower(fact))) problems.push(`missing "${fact}"`);
  });
  (expects.must_not_contain || []).forEach((fact) => {
    if (haystack.includes(lower(fact))) problems.push(`contains "${fact}"`);
  });
  if (testCase.covers) {
    const [doc, heading] = testCase.covers.split(' › ');
    const hit = top.some((r) => r.chunk.doc === doc && (!heading || r.chunk.heading === heading));
    if (!hit) problems.push(`no top-${TOP_K} passage from ${testCase.covers}`);
  }
  if (expects.top_source) {
    const first = top[0];
    const got = first ? `${first.chunk.doc} › ${first.chunk.heading}` : 'nothing';
    if (!first || !got.startsWith(expects.top_source)) {
      problems.push(`top passage is ${got}, expected ${expects.top_source}`);
    }
  }

  const passed = problems.length === 0;
  let status = passed ? 'pass' : 'fail';
  if (testCase.known_failure) status = passed ? 'unexpected-pass' : 'known-failure';

  return {
    id: testCase.id,
    question: testCase.question,
    covers: testCase.covers || null,
    source: testCase.source || null,
    status,
    problems,
    known_failure: testCase.known_failure || null,
    top: top.map((r) => ({doc: r.chunk.doc, heading: r.chunk.heading, score: Number(r.score.toFixed(2))})),
  };
}

// ── Main ─────────────────────────────────────────────────────────────────────

const corpora = {api: apiCorpus(), guides: guidesCorpus()};
const indexes = {api: buildIndex(corpora.api), guides: buildIndex(corpora.guides)};

// `npm run evals -- --explain EV-05` prints the ranking behind one case, which is
// usually enough to see why a fact did not come back.
const explainAt = process.argv.indexOf('--explain');
const explainId = explainAt > -1 ? process.argv[explainAt + 1] : null;

const suites = fs
  .readdirSync(EVALS_DIR)
  .filter((f) => f.endsWith('.yml'))
  .sort()
  .map((file) => {
    const spec = yaml.load(fs.readFileSync(path.join(EVALS_DIR, file), 'utf8'));
    const index = indexes[spec.corpus];
    if (!index) throw new Error(`${file}: unknown corpus "${spec.corpus}"`);
    if (explainId) {
      const c = spec.cases.find((x) => x.id === explainId);
      if (c) {
        console.log(`${c.id}: ${c.question}`);
        search(c.question, index).results.slice(0, 8).forEach((r, i) => {
          console.log(`${String(i + 1).padStart(2)}. ${r.score.toFixed(2)}  ${r.chunk.doc} › ${r.chunk.heading}  [${r.matched.join(', ')}]`);
          console.log(`    ${r.chunk.text.slice(0, 160)}…`);
        });
        process.exit(0);
      }
    }
    return {
      file: `evals/${file}`,
      corpus: spec.corpus,
      description: spec.description || '',
      cases: spec.cases.map((c) => runCase(c, index)),
    };
  });

const all = suites.flatMap((s) => s.cases);
const count = (status) => all.filter((c) => c.status === status).length;
const report = {
  generated_at: new Date().toISOString(),
  commit: process.env.GITHUB_SHA || null,
  top_k: TOP_K,
  corpus_size: {api: corpora.api.length, guides: corpora.guides.length},
  totals: {
    cases: all.length,
    pass: count('pass'),
    fail: count('fail'),
    known_failure: count('known-failure'),
    unexpected_pass: count('unexpected-pass'),
  },
  suites,
};

fs.mkdirSync(path.join(BUILD, 'evals'), {recursive: true});
fs.writeFileSync(path.join(BUILD, 'evals', 'report.json'), JSON.stringify(report, null, 2));

// ── Console and job summary ──────────────────────────────────────────────────

const ICON = {pass: '✓', fail: '✗', 'known-failure': '○', 'unexpected-pass': '!'};
const lines = [];
lines.push(`## Documentation evals: ${report.totals.pass} of ${report.totals.cases} passing`);
lines.push('');
lines.push(`Retrieval checked on the top ${TOP_K} passages. Corpus: ${corpora.api.length} API passages, ${corpora.guides.length} guide passages.`);
suites.forEach((suite) => {
  lines.push('');
  lines.push(`### ${suite.file}`);
  lines.push('');
  lines.push('| | Case | Question | Result |');
  lines.push('|---|---|---|---|');
  suite.cases.forEach((c) => {
    let result = 'pass';
    if (c.status === 'fail') result = c.problems.join('; ');
    if (c.status === 'known-failure') result = `known failure: ${c.known_failure}`;
    if (c.status === 'unexpected-pass') result = 'passes now: remove known_failure';
    lines.push(`| ${ICON[c.status]} | ${c.id} | ${c.question} | ${result} |`);
  });
});
const summary = lines.join('\n');
console.log(summary);

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`);
}

if (report.totals.fail > 0) {
  console.error(`\n${report.totals.fail} case(s) failed. A documentation change removed or buried a fact.`);
  process.exit(1);
}
