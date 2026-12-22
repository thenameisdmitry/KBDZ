#!/usr/bin/env node
/**
 * Builds the CV from cv/cv.yml.
 *
 *   npm run cv                              public PDF in static/cv/
 *   npm run cv -- --employer "Company"     private PDF and Word file in cv/private/
 *   npm run cv -- --docx                   also write a Word file next to the PDF
 *   npm run cv -- --out path/to/file.pdf   any other location
 *
 * The PDF is rendered as HTML and printed by headless Chrome. Set CHROME to the
 * browser binary if it is not in the default macOS location. The Word file is
 * built from the same data with the docx library, in the same layout.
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
  Table,
  TableBorders,
  TableCell,
  TableRow,
  TextRun as DocxTextRun,
  WidthType,
} from 'docx';

// Every run names its font, so that readers that ignore document defaults
// (Quick Look, some web viewers) still show Arial.
class TextRun extends DocxTextRun {
  constructor(opts) {
    super(typeof opts === 'string' ? {text: opts, font: 'Arial'} : {font: 'Arial', ...opts});
  }
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE_NAME = 'CV Dmitrii Zhukov.pdf';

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
function companyName(job) {
  if (employer && job.employer) return {name: employer, note: ''};
  return {name: job.company, note: job.employer ? ` (${job.employer})` : ''};
}
const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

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

// ─── HTML for the PDF ─────────────────────────────────────────────────────────

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) =>
  pieces(s)
    .map((p) => (p.bold ? `<strong>${esc(p.text)}</strong>` : p.url ? `<a href="${esc(p.url)}">${esc(p.text)}</a>` : esc(p.text)))
    .join('');
const link = (text, url) => (url ? `<a href="${esc(url)}">${esc(text)}</a>` : esc(text));
const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;

function renderHtml() {
  const contacts = `<ul class="contacts">${cv.contacts
    .map((c) => `<li><span class="key">${esc(c.label)}:</span> ${link(c.text, c.url)}</li>`)
    .join('')}</ul>`;

  const skills = `
    <p><strong>Core competencies:</strong> ${cv.competencies.map(esc).join(' | ')}</p>
    <ul>${cv.skills.map((s) => `<li><strong>${esc(s.label)}:</strong> ${s.items.map(esc).join(' | ')}</li>`).join('')}</ul>
    <p><strong>Languages:</strong> ${esc(cv.languages)}</p>`;

  const experience = cv.experience
    .map((job) => {
      const {name, note} = companyName(job);
      const site = job.url ? ` | ${link(host(job.url), job.url)}` : '';
      const roles = job.roles
        .map(
          (r) => `
          <p class="role"><strong>${esc(r.title)}</strong> | <em>${esc(r.dates)}</em></p>
          <ul>${r.bullets.map((b) => `<li><strong>${esc(b.label)}:</strong> ${inline(b.text)}</li>`).join('')}</ul>`,
        )
        .join('');
      return `<div class="job"><p class="company"><strong>${esc(name)}</strong>${esc(note)} | ${esc(job.location)}${site}</p>${roles}</div>`;
    })
    .join('');

  const projects = `<p>${inline(cv.projects.intro)}</p>
    <ul>${cv.projects.items.map((p) => `<li><strong>${esc(p.label)}:</strong> ${inline(p.text)}</li>`).join('')}</ul>`;

  const education = cv.education
    .map((e) => `<p class="edu"><strong>${esc(e.degree)}</strong><br><em>${esc(e.school)}</em> | ${esc(e.dates)}</p>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(cv.name)}: ${esc(cv.title)}</title>
<style>
  @page { size: A4; margin: 13mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; line-height: 1.3; color: #1a1a1a; }
  a { color: #6d28d9; text-decoration: none; }
  h1 { margin: 0; padding-bottom: 4px; border-bottom: 1px solid #1a1a1a; font-size: 20pt; letter-spacing: 0.02em; text-transform: uppercase; }
  .title { margin: 7px 0; font-size: 13pt; font-weight: 700; }
  .contacts { display: grid; grid-template-columns: 57fr 43fr; gap: 0; margin: 0; padding: 0; list-style: none; }
  .key { font-weight: 700; }
  section { margin-top: 9px; }
  h2 { margin: 0 0 5px; padding: 4px 0 2px; border-top: 2.5px solid #1a1a1a; border-bottom: 1px solid #8a8a8a;
       font-size: 11pt; letter-spacing: 0.04em; text-transform: uppercase; break-after: avoid; }
  p { margin: 0 0 4px; }
  ul { margin: 0 0 4px; padding-left: 15px; }
  li { margin-bottom: 1px; break-inside: avoid; }
  .job { margin-bottom: 4px; }
  .job + .job { padding-top: 5px; border-top: 1px solid #8a8a8a; }
  .company, .role { margin-bottom: 2px; break-after: avoid; }
  .edu { margin-bottom: 4px; break-inside: avoid; }
</style>
</head>
<body>
  <h1>${esc(cv.name)}</h1>
  <p class="title">${esc(cv.title)}</p>
  ${contacts}
  ${section('Professional Summary', `<p>${inline(cv.summary)}</p>`)}
  ${section('Core Competencies and Technical Expertise', skills)}
  ${section('Work Experience', experience)}
  ${section('Portfolio Projects', projects)}
  ${section('Education', education)}
</body>
</html>
`;
}

function printPdf(html, file) {
  const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-'));
  const htmlFile = path.join(tmp, 'cv.html');
  fs.writeFileSync(htmlFile, html);
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      `--print-to-pdf=${file}`,
      `file://${htmlFile}`,
    ],
    {stdio: 'ignore'},
  );
  fs.rmSync(tmp, {recursive: true, force: true});
}

// ─── Word file ────────────────────────────────────────────────────────────────

// Sizes are in half-points (21 = 10.5 pt) and distances in twentieths of a point.
const BODY = 21;
const DARK = '1A1A1A';
const GREY = '8A8A8A';
const PAGE_W = 11906; // A4
const MARGIN_X = 794; // 14 mm
const MARGIN_Y = 737; // 13 mm
const TEXT_W = PAGE_W - 2 * MARGIN_X;
const LEFT_W = Math.round(TEXT_W * 0.57); // the long contacts sit in the left column

function runs(s, base = {}) {
  return pieces(s).map((p) =>
    p.url
      ? new ExternalHyperlink({link: p.url, children: [new TextRun({...base, text: p.text, style: 'CvLink'})]})
      : new TextRun({...base, text: p.text, bold: base.bold || p.bold}),
  );
}
const linkRun = (text, url) =>
  url ? new ExternalHyperlink({link: url, children: [new TextRun({text, style: 'CvLink'})]}) : new TextRun(text);

const heading = (text) =>
  new Paragraph({
    keepNext: true,
    spacing: {before: 180, after: 100},
    border: {
      top: {style: BorderStyle.SINGLE, size: 18, color: DARK, space: 4},
      bottom: {style: BorderStyle.SINGLE, size: 4, color: GREY, space: 2},
    },
    children: [new TextRun({text: text.toUpperCase(), bold: true, size: 22, characterSpacing: 8})],
  });

const bullet = (label, text) =>
  new Paragraph({
    numbering: {reference: 'bullets', level: 0},
    keepLines: true,
    spacing: {after: 20},
    children: [new TextRun({text: `${label}: `, bold: true}), ...runs(text)],
  });

function renderDocx() {
  const body = [];

  body.push(
    new Paragraph({
      spacing: {after: 120},
      border: {bottom: {style: BorderStyle.SINGLE, size: 6, color: DARK, space: 4}},
      children: [new TextRun({text: cv.name.toUpperCase(), bold: true, size: 40})],
    }),
    new Paragraph({spacing: {before: 60, after: 100}, children: [new TextRun({text: cv.title, bold: true, size: 26})]}),
  );

  // Contacts in two columns: a borderless table keeps them aligned in every reader.
  const contactCell = (c, w) =>
    new TableCell({
      width: {size: w, type: WidthType.DXA},
      margins: {left: 0, right: 0, top: 0, bottom: 0},
      children: [
        new Paragraph({
          spacing: {after: 0},
          children: c ? [new TextRun({text: `${c.label}: `, bold: true}), linkRun(c.text, c.url)] : [],
        }),
      ],
    });
  const rows = [];
  for (let i = 0; i < cv.contacts.length; i += 2) {
    rows.push(new TableRow({children: [contactCell(cv.contacts[i], LEFT_W), contactCell(cv.contacts[i + 1], TEXT_W - LEFT_W)]}));
  }
  body.push(
    new Table({
      width: {size: TEXT_W, type: WidthType.DXA},
      columnWidths: [LEFT_W, TEXT_W - LEFT_W],
      borders: TableBorders.NONE,
      rows,
    }),
  );

  body.push(heading('Professional Summary'), new Paragraph({children: runs(cv.summary)}));

  body.push(
    heading('Core Competencies and Technical Expertise'),
    new Paragraph({children: [new TextRun({text: 'Core competencies: ', bold: true}), new TextRun(cv.competencies.join(' | '))]}),
    ...cv.skills.map((s) => bullet(s.label, s.items.join(' | '))),
    new Paragraph({
      spacing: {before: 60},
      children: [new TextRun({text: 'Languages: ', bold: true}), new TextRun(cv.languages)],
    }),
  );

  body.push(heading('Work Experience'));
  cv.experience.forEach((job, i) => {
    const {name, note} = companyName(job);
    body.push(
      new Paragraph({
        keepNext: true,
        spacing: {before: i === 0 ? 0 : 100, after: 40},
        border: i === 0 ? undefined : {top: {style: BorderStyle.SINGLE, size: 4, color: GREY, space: 5}},
        children: [
          new TextRun({text: name, bold: true}),
          new TextRun(`${note} | ${job.location}`),
          ...(job.url ? [new TextRun(' | '), linkRun(host(job.url), job.url)] : []),
        ],
      }),
    );
    job.roles.forEach((r) => {
      body.push(
        new Paragraph({
          keepNext: true,
          spacing: {after: 40},
          children: [new TextRun({text: r.title, bold: true}), new TextRun(' | '), new TextRun({text: r.dates, italics: true})],
        }),
        ...r.bullets.map((b) => bullet(b.label, b.text)),
      );
    });
  });

  body.push(
    heading('Portfolio Projects'),
    new Paragraph({keepNext: true, children: runs(cv.projects.intro)}),
    ...cv.projects.items.map((p) => bullet(p.label, p.text)),
  );

  body.push(heading('Education'));
  cv.education.forEach((e) => {
    body.push(
      new Paragraph({keepNext: true, spacing: {after: 0}, children: [new TextRun({text: e.degree, bold: true})]}),
      new Paragraph({
        spacing: {after: 80},
        children: [new TextRun({text: e.school, italics: true}), new TextRun(` | ${e.dates}`)],
      }),
    );
  });

  return new Document({
    creator: cv.name,
    title: `${cv.name}: ${cv.title}`,
    styles: {
      default: {
        document: {
          run: {font: 'Arial', size: BODY, color: DARK},
          paragraph: {spacing: {after: 60, line: 264}},
        },
      },
      characterStyles: [{id: 'CvLink', name: 'CV Link', run: {color: '6D28D9'}}],
    },
    numbering: {
      config: [
        {
          reference: 'bullets',
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: '•',
              alignment: AlignmentType.LEFT,
              style: {paragraph: {indent: {left: 300, hanging: 220}}, run: {font: 'Arial'}},
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {page: {margin: {top: MARGIN_Y, bottom: MARGIN_Y, left: MARGIN_X, right: MARGIN_X}}},
        children: body,
      },
    ],
  });
}

// ─── Build ────────────────────────────────────────────────────────────────────

fs.mkdirSync(path.dirname(out), {recursive: true});
printPdf(renderHtml(), out);
const written = [out];

if (writeDocx) {
  const docxFile = out.replace(/\.pdf$/i, '.docx');
  fs.writeFileSync(docxFile, await Packer.toBuffer(renderDocx()));
  written.push(docxFile);
}

for (const f of written) {
  console.log(`CV written to ${path.relative(process.cwd(), f) || f}${employer ? ' (private copy)' : ''}`);
}
