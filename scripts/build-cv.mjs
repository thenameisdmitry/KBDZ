#!/usr/bin/env node
/**
 * Builds the CV from cv/cv.yml.
 *
 *   npm run cv                              public PDF in static/cv/
 *   npm run cv -- --employer "Company"     private PDF and Word file in cv/private/
 *   npm run cv -- --docx                   also write a Word file next to the PDF
 *   npm run cv -- --out path/to/file.pdf   any other location
 *   npm run cv -- --html path/to/cv.html   only the HTML, to adjust the layout
 *
 * The PDF is rendered as HTML and printed by headless Chrome. Set CHROME to the
 * browser binary if it is not in the default macOS location. The layout has two
 * fixed A4 pages; before printing, Chrome measures both columns of each page,
 * and the build stops if any of them overflows.
 *
 * Fonts (Inter, JetBrains Mono, Syncopate; SIL Open Font License) are downloaded
 * from Google Fonts on the first run, cached in cv/fonts/ (git-ignored), and
 * embedded in the HTML, so that printing does not depend on the network.
 *
 * The Word file is built from the same data with the docx library. It keeps the
 * colors and the order of the PDF in one column with standard fonts, so that it
 * opens correctly in any editor and parses well in applicant tracking systems.
 */
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import yaml from 'js-yaml';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  LevelFormat,
  Packer,
  Paragraph,
  ShadingType,
  Tab,
  TabStopType,
  Table,
  TableBorders,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun as DocxTextRun,
  VerticalAlign,
  WidthType,
} from 'docx';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE_NAME = 'CV Dmitrii Zhukov.pdf';
const FONT_DIR = path.join(ROOT, 'cv', 'fonts');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
}

const employer = arg('employer');
const out = path.resolve(
  arg('out') ||
    (employer ? path.join(ROOT, 'cv', 'private', FILE_NAME) : path.join(ROOT, 'static', 'cv', FILE_NAME)),
);
const writeDocx = Boolean(employer) || process.argv.includes('--docx');

const cv = yaml.load(fs.readFileSync(path.join(ROOT, 'cv', 'cv.yml'), 'utf8'));

// The company line of a job, with the employer shown or withheld.
function company(job) {
  if (employer && job.employer_note) return {name: employer, note: ''};
  return {name: job.company, note: job.employer_note || ''};
}

// Splits a string with **bold** and [text](url) into typed pieces.
function pieces(s) {
  return String(s)
    .split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/)
    .filter(Boolean)
    .map((p) => {
      let m = p.match(/^\*\*(.+)\*\*$/);
      if (m) return {text: m[1], bold: true};
      m = p.match(/^\[(.+)\]\((.+)\)$/);
      if (m) return {text: m[1], url: m[2]};
      return {text: p};
    });
}

// A bullet is a string, or {text, page_break_before} where the page breaks.
const bulletText = (b) => (typeof b === 'string' ? b : b.text);

// Experience is split between the two pages at the company, role, group, or
// bullet marked `page_break_before`. A company or a role that continues on page 2 is shown
// there again, marked as continued.
function splitExperience() {
  const pages = [[], []];
  let page = 0;
  for (const job of cv.experience) {
    const parts = [null, null];
    if (job.page_break_before) page = 1;
    for (const role of job.roles) {
      if (role.page_break_before) page = 1;
      for (const group of role.groups) {
        if (group.page_break_before) page = 1;
        for (const bullet of group.bullets) {
          if (bullet?.page_break_before) page = 1;
          parts[page] ??= {job, roles: [], continued: page === 1 && Boolean(parts[0])};
          const roles = parts[page].roles;
          if (roles.at(-1)?.role !== role) {
            const continued = page === 1 && Boolean(parts[0]?.roles.some((r) => r.role === role));
            roles.push({role, groups: [], continued});
          }
          const groups = roles.at(-1).groups;
          if (groups.at(-1)?.group !== group) groups.push({group, label: group.label, bullets: []});
          groups.at(-1).bullets.push(bulletText(bullet));
        }
      }
    }
    parts.forEach((p, i) => p && pages[i].push(p));
  }
  return pages;
}

// Timeline nodes follow the gradient of the line: pink, violet, purple, cyan.
const NODE_COLORS = ['#FF2E88', '#B04CF0', '#7B61FF', '#2DE2E6'];
const nodeColor = (job) => NODE_COLORS[Math.min(cv.experience.indexOf(job), NODE_COLORS.length - 1)];

// ─── Fonts ────────────────────────────────────────────────────────────────────

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@400;700&family=Syncopate:wght@700&display=block';
const SUBSETS = new Set(['latin', 'latin-ext']);

async function fontCss() {
  const cssFile = path.join(FONT_DIR, 'fonts.css');
  if (!fs.existsSync(cssFile)) {
    try {
      const res = await fetch(FONTS_URL, {
        headers: {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'},
      });
      const css = await res.text();
      const blocks = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g)]
        .filter(([, subset]) => SUBSETS.has(subset))
        .map(([, , block]) => block);
      if (!blocks.length) throw new Error('no font faces in the response');
      fs.mkdirSync(FONT_DIR, {recursive: true});
      const local = [];
      for (const block of blocks) {
        const url = block.match(/url\((https:[^)]+)\)/)[1];
        const file = path.basename(new URL(url).pathname);
        if (!fs.existsSync(path.join(FONT_DIR, file))) {
          const data = Buffer.from(await (await fetch(url)).arrayBuffer());
          fs.writeFileSync(path.join(FONT_DIR, file), data);
        }
        local.push(block.replace(url, file));
      }
      fs.writeFileSync(cssFile, local.join('\n'));
    } catch (err) {
      console.warn(`Fonts could not be downloaded (${err.message}); the PDF uses fallback fonts.`);
      return '';
    }
  }
  return fs
    .readFileSync(cssFile, 'utf8')
    .replace(/url\(([^)]+\.woff2)\)/g, (_m, file) =>
      `url(data:font/woff2;base64,${fs.readFileSync(path.join(FONT_DIR, file)).toString('base64')})`,
    );
}

// ─── HTML for the PDF ─────────────────────────────────────────────────────────

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) =>
  pieces(s)
    .map((p) => (p.bold ? `<strong>${esc(p.text)}</strong>` : p.url ? `<a href="${esc(p.url)}">${esc(p.text)}</a>` : esc(p.text)))
    .join('');
const link = (text, url) => (url ? `<a href="${esc(url)}">${esc(text)}</a>` : esc(text));
const heading = (title) => `<h2>${esc(title)}</h2>`;

function renderJobs(parts) {
  return parts
    .map(({job, roles, continued}) => {
      const {name, note} = company(job);
      const subText = [note, job.summary].filter(Boolean).join(' · ');
      const sub = !continued && subText ? `<p class="co-sub">${esc(subText)}</p>` : '';
      const roleHtml = roles
        .map(({role, groups, continued: roleContinued}) => {
          const where = roleContinued ? 'continued' : role.location;
          const head = `<div class="role"><p><strong>${esc(role.title)}</strong>${where ? ` <span class="muted">· ${esc(where)}</span>` : ''}</p>${
            role.dates ? `<span class="role-dates">${esc(role.dates.replace(/ – /g, '\u2009–\u2009'))}</span>` : ''
          }</div>`;
          const body = groups
            .map(
              (g) =>
                `${g.label ? `<p class="group">${esc(g.label)}</p>` : ''}<ul class="squares">${g.bullets
                  .map((b) => `<li>${inline(b)}</li>`)
                  .join('')}</ul>`,
            )
            .join('');
          return head + body;
        })
        .join('');
      return `<div class="job" style="--node:${nodeColor(job)}">
        <div class="co"><p class="co-name">${esc(name)}</p><span class="co-dates">${esc(job.dates)}</span></div>
        ${sub}${roleHtml}</div>`;
    })
    .join('');
}

function renderHtml(fonts) {
  const [exp1, exp2] = splitExperience();

  const contacts = cv.contacts
    .map((c) => `<li class="${c.accent ? 'accent' : ''}">${c.label ? `${esc(c.label)}: ` : ''}${link(c.text, c.url)}</li>`)
    .join('');

  const stack = cv.stack
    .map((s) => `<div class="stack"><p class="label">${esc(s.label)}</p><p>${s.items.map(esc).join(', ')}</p></div>`)
    .join('');

  const languages = `<ul class="langs">${cv.languages
    .map((l) => `<li><span>${esc(l.name)}</span><span class="level">${esc(l.level)}</span></li>`)
    .join('')}</ul>`;

  const focus = `<ul class="diamonds">${cv.focus.items
    .map((f) => `<li><strong>${esc(f.label)}:</strong> ${inline(f.text)}</li>`)
    .join('')}</ul>`;

  const education = cv.education
    .map((e) => `<div class="edu"><p class="degree">${esc(e.degree)}</p><p class="muted">${esc(e.school)}</p><p class="edu-dates">${esc(e.dates)}</p></div>`)
    .join('');

  const portfolio = `<p class="pf-url">${link(cv.portfolio.url.replace(/^https?:\/\//, '').replace(/\/$/, ''), cv.portfolio.url)}</p>
    <ul class="pf">${cv.portfolio.items.map((p) => `<li><strong>${esc(p.label)}:</strong> ${inline(p.text)}</li>`).join('')}</ul>`;

  const title = esc(cv.title);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(cv.name)}: ${title}</title>
<style>
${fonts}
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body { font-family: Inter, 'Helvetica Neue', Arial, sans-serif; font-size: 9.6pt; line-height: 1.42; color: #0A0A0A;
         -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  a { color: inherit; text-decoration: none; }
  p { margin: 0; }
  ul { margin: 0; padding: 0; list-style: none; }
  .mono, h2, .label, .eyebrow, .tagline, .contacts, .co-dates, .role-dates, .group, .level, .edu-dates, .continued, .pf-url, .mini-title {
    font-family: 'JetBrains Mono', Menlo, monospace; }

  .page { position: relative; width: 210mm; height: 297mm; overflow: hidden; display: flex; flex-direction: column;
          break-after: page; }
  .page:last-child { break-after: auto; }
  .footbar { position: absolute; left: 0; right: 0; bottom: 0; height: 1.5mm;
             background: linear-gradient(90deg, #2DE2E6, #7B61FF 50%, #FF2E88); }

  /* Page 1 header */
  .hero { background: #0A0A0A; color: #FFFFFF; display: flex; justify-content: space-between; gap: 8mm;
          padding: 7.5mm 8mm 7mm 13mm; border-bottom: 2.4px solid #2DE2E6; box-shadow: 0 1.5px 8px rgba(45, 226, 230, 0.45); }
  .eyebrow { color: #FF4BE2; font-weight: 700; font-size: 8pt; letter-spacing: 0.18em; text-transform: uppercase; }
  .hero > div { flex: 1; min-width: 0; }
  .eyebrow, h1 { white-space: nowrap; }
  h1 { margin: 2.4mm 0 3mm; font-family: Syncopate, 'Arial Black', sans-serif; font-weight: 700; font-size: 24pt; line-height: 1;
       letter-spacing: 0.01em; text-transform: uppercase; }
  .nw { white-space: nowrap; }
  .tagline { color: #D9D9D9; font-size: 8pt; line-height: 1.55; max-width: 92mm; }
  .contacts { text-align: right; color: #E6E6E6; font-size: 7.8pt; line-height: 1.62; white-space: nowrap; }
  .contacts .accent { color: #2DE2E6; font-weight: 700; }

  /* Page 2 header */
  .mini { background: #0A0A0A; display: flex; justify-content: space-between; align-items: center; padding: 4.6mm 12.5mm 4.4mm 13mm;
          border-bottom: 2.4px solid #2DE2E6; box-shadow: 0 1.5px 8px rgba(45, 226, 230, 0.45); }
  .mini-name { color: #FFFFFF; font-family: Syncopate, 'Arial Black', sans-serif; font-weight: 700; font-size: 11.5pt; text-transform: uppercase; }
  .mini-title { color: #FF4BE2; font-weight: 700; font-size: 7.6pt; letter-spacing: 0.18em; text-transform: uppercase; }

  /* Two columns */
  .cols { flex: 1; min-height: 0; display: grid; grid-template-columns: 47mm minmax(0, 1fr); column-gap: 8mm;
          padding: 8.5mm 13mm 9mm 13mm; }
  aside, main { min-height: 0; overflow: hidden; }

  h2 { position: relative; margin: 0 0 3.2mm; padding-bottom: 2.2mm; font-size: 8.8pt; font-weight: 700; letter-spacing: 0.24em;
       text-transform: uppercase; }
  h2::after { content: ''; position: absolute; left: 0; right: 4mm; bottom: 0; height: 2.2px;
              background: linear-gradient(90deg, #FF2E88, rgba(255, 46, 136, 0.35) 55%, rgba(255, 46, 136, 0)); }
  section + section { margin-top: 5mm; }

  /* Side column */
  .stack + .stack { margin-top: 2.6mm; }
  .label { color: #4A4A4A; font-size: 7.4pt; font-weight: 700; letter-spacing: 0.17em; text-transform: uppercase; margin-bottom: 0.6mm; }
  .langs li { display: flex; justify-content: space-between; align-items: baseline; padding: 0.55mm 0; }
  .level { font-size: 8pt; font-weight: 700; }
  .edu + .edu { margin-top: 3.4mm; }
  .degree { font-weight: 600; }
  .muted { color: #4A4A4A; }
  .edu-dates { color: #D6006E; font-size: 8pt; font-weight: 700; margin-top: 0.8mm; }
  .pf-url { color: #7B61FF; font-size: 6.9pt; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; margin-bottom: 2.2mm; }
  .pf li + li { margin-top: 2.2mm; }

  /* Lists in the main column */
  .diamonds li { position: relative; padding-left: 5.5mm; }
  .diamonds li + li { margin-top: 1.7mm; }
  .diamonds li::before { content: ''; position: absolute; left: 0.6mm; top: 1.55mm; width: 1.9mm; height: 1.9mm; background: #FF2E88;
                         transform: rotate(45deg); }
  .squares li { position: relative; padding-left: 4.4mm; }
  .squares li + li { margin-top: 1.25mm; }
  .squares li::before { content: ''; position: absolute; left: 0.3mm; top: 1.65mm; width: 1.5mm; height: 1.5mm; background: #7B61FF; }

  /* Experience timeline */
  .timeline { position: relative; padding-left: 7.2mm; }
  .timeline::before { content: ''; position: absolute; left: 1.5mm; top: 2.6mm; bottom: 0.5mm; width: 2px;
                      background: linear-gradient(#FF2E88, #7B61FF 55%, #2DE2E6); }
  .job + .job { margin-top: 4.6mm; }
  .co { position: relative; display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
  .co::before { content: ''; position: absolute; left: -6.9mm; top: 1.05mm; width: 2.6mm; height: 2.6mm; background: var(--node);
                border: 1.3px solid #0A0A0A; transform: rotate(45deg); }
  .co-name { font-size: 12pt; font-weight: 700; }
  .co-dates { color: #D6006E; font-size: 8.4pt; font-weight: 700; text-transform: uppercase; white-space: nowrap; }
  .co-sub { color: #4A4A4A; margin-top: 0.6mm; }
  .role { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; margin-top: 2.2mm; }
  .role strong { font-weight: 600; }
  .role-dates { font-size: 7.4pt; white-space: nowrap; }
  .group { color: #4A4A4A; font-size: 7.4pt; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; margin: 2.6mm 0 1.2mm; }
  .role + ul.squares { margin-top: 1.6mm; }
  .continued { color: #4A4A4A; font-size: 7.6pt; margin-top: 2.8mm; }
</style>
</head>
<body>
  <div class="page">
    <header class="hero">
      <div>
        <p class="eyebrow">${title}</p>
        <h1>${esc(cv.name)}</h1>
        <p class="tagline">${cv.tagline.split(' · ').map((t) => `<span class="nw">${esc(t)}</span>`).join(' · ')}</p>
      </div>
      <ul class="contacts">${contacts}</ul>
    </header>
    <div class="cols">
      <aside>
        <section>${heading('Stack')}${stack}</section>
        <section>${heading('Languages')}${languages}</section>
      </aside>
      <main>
        <section>${heading('Profile')}<p>${inline(cv.profile)}</p></section>
        <section>${heading(cv.focus.title)}${focus}</section>
        <section>${heading('Experience')}<div class="timeline">${renderJobs(exp1)}</div>
          ${exp2.length ? '<p class="continued">Continued on page 2</p>' : ''}</section>
      </main>
    </div>
    <div class="footbar"></div>
  </div>
  <div class="page">
    <header class="mini"><span class="mini-name">${esc(cv.name)}</span><span class="mini-title">${title} · 2 / 2</span></header>
    <div class="cols">
      <aside>
        <section>${heading('Education')}${education}</section>
        <section>${heading(cv.portfolio.title)}${portfolio}</section>
      </aside>
      <main>
        <section>${heading('Experience, continued')}<div class="timeline">${renderJobs(exp2)}</div></section>
      </main>
    </div>
    <div class="footbar"></div>
  </div>
<script>
  // Read by the build before printing: a column whose content is taller than
  // the column overflows its page.
  document.fonts.ready.then(() => {
    const over = [];
    document.querySelectorAll('.page').forEach((page, i) => {
      page.querySelectorAll('aside, main').forEach((col) => {
        const extra = col.scrollHeight - col.clientHeight;
        if (extra > 1) over.push('page ' + (i + 1) + ' ' + col.tagName.toLowerCase() + ' by ' + extra + 'px');
      });
    });
    document.body.setAttribute('data-overflow', over.join('; ') || 'none');
  });
</script>
</body>
</html>
`;
}

function chrome(args, htmlFile, tmp) {
  return execFileSync(
    CHROME,
    ['--headless=new', '--disable-gpu', `--user-data-dir=${path.join(tmp, 'profile')}`, ...args, `file://${htmlFile}`],
    {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024},
  );
}

function printPdf(html, file) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-'));
  const htmlFile = path.join(tmp, 'cv.html');
  fs.writeFileSync(htmlFile, html);
  try {
    const dom = chrome(['--virtual-time-budget=10000', '--dump-dom'], htmlFile, tmp);
    const overflow = dom.match(/data-overflow="([^"]*)"/)?.[1];
    if (overflow === undefined) console.warn('The page fit could not be checked.');
    else if (overflow !== 'none') throw new Error(`The CV does not fit its pages: ${overflow}. Shorten the text or move the page break.`);
    chrome(['--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${file}`], htmlFile, tmp);
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
  const pages = (fs.readFileSync(file, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (pages !== 2) throw new Error(`Expected a 2-page PDF, got ${pages} pages.`);
}

// ─── Word file ────────────────────────────────────────────────────────────────

// Sizes are in half-points (19 = 9.5 pt) and distances in twentieths of a point.
const C = {
  ink: '0A0A0A', grey: '4A4A4A', light: 'E6E6E6', silver: 'D9D9D9', white: 'FFFFFF',
  pink: 'FF2E88', magenta: 'FF4BE2', date: 'D6006E', purple: '7B61FF', cyan: '2DE2E6',
};
const BODY = 19;
const PAGE_W = 11906; // A4
const MARGIN_X = 794; // 14 mm
const MARGIN_Y = 680; // 12 mm
const TEXT_W = PAGE_W - 2 * MARGIN_X;

// Every run names its font, so that readers that ignore document defaults
// (Quick Look, some web viewers) still show Arial.
class TextRun extends DocxTextRun {
  constructor(opts) {
    super(typeof opts === 'string' ? {text: opts, font: 'Arial'} : {font: 'Arial', ...opts});
  }
}

// Dates sit at a right tab stop on the right margin. A classic tab stop works
// in Word, Google Docs, Pages, and Quick Look.
const RIGHT_STOP = [{type: TabStopType.RIGHT, position: TEXT_W}];
const tabbed = (text, opts) => new TextRun({...opts, children: [new Tab(), text]});

function runs(s, base = {}) {
  return pieces(s).map((p) =>
    p.url
      ? new ExternalHyperlink({link: p.url, children: [new TextRun({...base, text: p.text, color: C.purple})]})
      : new TextRun({...base, text: p.text, bold: base.bold || p.bold}),
  );
}

const docHeading = (text) =>
  new Paragraph({
    keepNext: true,
    spacing: {before: 260, after: 120},
    border: {bottom: {style: BorderStyle.SINGLE, size: 12, color: C.pink, space: 3}},
    children: [new TextRun({text: text.toUpperCase(), bold: true, size: 18, characterSpacing: 40, color: C.ink})],
  });

const listItem = (reference, children) =>
  new Paragraph({numbering: {reference, level: 0}, keepLines: true, spacing: {after: 50}, children});

function headerTable() {
  const left = [
    new Paragraph({
      spacing: {after: 60},
      children: [new TextRun({text: cv.title.toUpperCase(), bold: true, size: 15, color: C.magenta, characterSpacing: 30})],
    }),
    new Paragraph({
      spacing: {after: 80},
      children: [new TextRun({text: cv.name.toUpperCase(), bold: true, size: 44, color: C.white, characterSpacing: 10})],
    }),
    new Paragraph({spacing: {after: 0}, children: [new TextRun({text: cv.tagline, size: 15, color: C.silver})]}),
  ];
  const right = cv.contacts.map(
    (c) =>
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: {after: 10},
        children: [
          new TextRun({text: c.label ? `${c.label}: ` : '', size: 15, color: c.accent ? C.cyan : C.light, bold: c.accent}),
          c.url
            ? new ExternalHyperlink({link: c.url, children: [new TextRun({text: c.text, size: 15, color: C.light})]})
            : new TextRun({text: c.text, size: 15, color: c.accent ? C.cyan : C.light, bold: c.accent}),
        ],
      }),
  );
  const leftW = Math.round(TEXT_W * 0.52);
  const cell = (children, w) =>
    new TableCell({
      width: {size: w, type: WidthType.DXA},
      shading: {type: ShadingType.CLEAR, color: 'auto', fill: C.ink},
      verticalAlign: VerticalAlign.CENTER,
      margins: {top: 220, bottom: 220, left: 240, right: 240},
      children,
    });
  return new Table({
    width: {size: TEXT_W, type: WidthType.DXA},
    columnWidths: [leftW, TEXT_W - leftW],
    layout: TableLayoutType.FIXED,
    borders: TableBorders.NONE,
    rows: [new TableRow({children: [cell(left, leftW), cell(right, TEXT_W - leftW)]})],
  });
}

function renderDocx() {
  const body = [
    headerTable(),
    // The cyan line under the header.
    new Paragraph({
      spacing: {after: 0},
      border: {top: {style: BorderStyle.SINGLE, size: 18, color: C.cyan, space: 0}},
      children: [],
    }),
  ];

  body.push(docHeading('Profile'), new Paragraph({spacing: {after: 40}, children: runs(cv.profile)}));

  body.push(
    docHeading(cv.focus.title),
    ...cv.focus.items.map((f) => listItem('diamonds', [new TextRun({text: `${f.label}: `, bold: true}), ...runs(f.text)])),
  );

  body.push(docHeading('Experience'));
  cv.experience.forEach((job, i) => {
    const {name, note} = company(job);
    body.push(
      new Paragraph({
        keepNext: true,
        tabStops: RIGHT_STOP,
        spacing: {before: i === 0 ? 0 : 200, after: 30},
        children: [
          new TextRun({text: name, bold: true, size: 24}),
          tabbed(job.dates.toUpperCase(), {bold: true, size: 16, color: C.date}),
        ],
      }),
    );
    const subText = [note, job.summary].filter(Boolean).join(' · ');
    if (subText) {
      body.push(new Paragraph({keepNext: true, spacing: {after: 40}, children: [new TextRun({text: subText, color: C.grey})]}));
    }
    job.roles.forEach((role) => {
      body.push(
        new Paragraph({
          keepNext: true,
          tabStops: RIGHT_STOP,
          spacing: {before: 80, after: 40},
          children: [
            new TextRun({text: role.title, bold: true}),
            new TextRun({text: role.location ? ` · ${role.location}` : '', color: C.grey}),
            ...(role.dates ? [tabbed(role.dates, {size: 16})] : []),
          ],
        }),
      );
      role.groups.forEach((g) => {
        if (g.label) {
          body.push(
            new Paragraph({
              keepNext: true,
              spacing: {before: 100, after: 40},
              children: [new TextRun({text: g.label.toUpperCase(), bold: true, size: 15, color: C.grey, characterSpacing: 30})],
            }),
          );
        }
        g.bullets.forEach((b) => body.push(listItem('squares', runs(bulletText(b)))));
      });
    });
  });

  body.push(
    docHeading('Stack'),
    ...cv.stack.map(
      (s) =>
        new Paragraph({
          spacing: {after: 50},
          children: [new TextRun({text: `${s.label}: `, bold: true, color: C.grey}), new TextRun(s.items.join(', '))],
        }),
    ),
  );

  body.push(
    docHeading('Languages'),
    new Paragraph({
      children: cv.languages.flatMap((l, i) => [
        new TextRun(i ? ' · ' : ''),
        new TextRun(`${l.name} `),
        new TextRun({text: l.level, bold: true}),
      ]),
    }),
  );

  body.push(docHeading('Education'));
  cv.education.forEach((e) => {
    body.push(
      new Paragraph({
        keepNext: true,
        tabStops: RIGHT_STOP,
        spacing: {after: 0},
        children: [
          new TextRun({text: e.degree, bold: true}),
          tabbed(e.dates, {bold: true, size: 16, color: C.date}),
        ],
      }),
      new Paragraph({spacing: {after: 100}, children: [new TextRun({text: e.school, color: C.grey})]}),
    );
  });

  body.push(
    docHeading(cv.portfolio.title),
    new Paragraph({
      keepNext: true,
      spacing: {after: 60},
      children: [
        new ExternalHyperlink({
          link: cv.portfolio.url,
          children: [new TextRun({text: cv.portfolio.url.replace(/^https?:\/\//, '').replace(/\/$/, ''), bold: true, color: C.purple})],
        }),
      ],
    }),
    ...cv.portfolio.items.map((p) => listItem('squares', [new TextRun({text: `${p.label}: `, bold: true}), ...runs(p.text)])),
  );

  const bulletLevel = (text, color, size) => ({
    level: 0,
    format: LevelFormat.BULLET,
    text,
    alignment: AlignmentType.LEFT,
    style: {paragraph: {indent: {left: 300, hanging: 240}}, run: {font: 'Arial', color, size}},
  });

  return new Document({
    creator: cv.name,
    title: `${cv.name}: ${cv.title}`,
    styles: {
      default: {
        document: {
          run: {font: 'Arial', size: BODY, color: C.ink},
          paragraph: {spacing: {after: 60, line: 276}},
        },
      },
    },
    numbering: {
      config: [
        {reference: 'diamonds', levels: [bulletLevel('◆', C.pink, 20)]},
        {reference: 'squares', levels: [bulletLevel('■', C.purple, 18)]},
      ],
    },
    sections: [
      {
        properties: {page: {size: {width: PAGE_W, height: 16838}, margin: {top: MARGIN_Y, bottom: MARGIN_Y, left: MARGIN_X, right: MARGIN_X}}},
        children: body,
      },
    ],
  });
}

// ─── Build ────────────────────────────────────────────────────────────────────

// `--html file.html` writes the page that Chrome prints and stops: useful to
// adjust the layout in a browser.
const htmlOut = arg('html');
if (htmlOut) {
  fs.writeFileSync(htmlOut, renderHtml(await fontCss()));
  console.log(`HTML written to ${htmlOut}`);
  process.exit(0);
}

fs.mkdirSync(path.dirname(out), {recursive: true});
printPdf(renderHtml(await fontCss()), out);
const written = [out];

if (writeDocx) {
  const docxFile = out.replace(/\.pdf$/i, '.docx');
  fs.writeFileSync(docxFile, await Packer.toBuffer(renderDocx()));
  written.push(docxFile);
}

for (const f of written) {
  console.log(`CV written to ${path.relative(process.cwd(), f) || f}${employer ? ' (private copy)' : ''}`);
}
