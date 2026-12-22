#!/usr/bin/env node
/**
 * Writes a Markdown copy of every published page, plus two files for machines:
 *
 *   build/<page>.md        the page as Markdown, next to its HTML
 *   build/llms-full.txt    every page in one file, in sidebar order
 *   build/mcp/pages.json   the same pages as data, read by the MCP server in mcp/
 *
 * The copies are made from the rendered HTML, not from the MDX source. The HTML
 * is what a reader gets: components are already resolved, the API reference
 * (written as React pages) is included, and a copy cannot say anything the page
 * does not. Interactive elements cannot be copied, so each one leaves a short
 * note saying what it does (the data-md-note attribute on its root element).
 *
 * Unlisted pages (robots noindex) are skipped. Run after `docusaurus build`;
 * `npm run build` does both.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import * as cheerio from 'cheerio';
import {unified} from 'unified';
import rehypeParse from 'rehype-parse';
import rehypeRemark from 'rehype-remark';
import remarkGfm from 'remark-gfm';
import remarkStringify from 'remark-stringify';

const BUILD = path.join(process.cwd(), 'build');

// Pages that are lists, redirects or full-screen tools rather than documents.
const SKIP = [
  /^404\.html$/,
  /^search\.html$/,
  /^blog\.html$/,
  /^articles\.html$/,
  /^articles\/(archive|authors|tags|page)(\/|\.html$)/,
  /^pipeline-simulator\.html$/,
  /^api\/specification(\/|\.html$)/,
  /^docs\/portfolio\.html$/,
];

const toMarkdown = unified()
  .use(rehypeParse, {fragment: true})
  .use(rehypeRemark)
  .use(remarkGfm)
  .use(remarkStringify, {bullet: '-', emphasis: '_', fences: true, rule: '-'});

async function listHtml(dir, base = '') {
  const entries = await fs.readdir(path.join(dir, base), {withFileTypes: true});
  const files = [];
  for (const entry of entries) {
    const rel = path.posix.join(base, entry.name);
    if (entry.isDirectory()) {
      if (['assets', 'img', 'files', 'cv', 'openapi', 'evals', 'mcp'].includes(rel)) continue;
      files.push(...(await listHtml(dir, rel)));
    } else if (entry.name.endsWith('.html')) {
      files.push(rel);
    }
  }
  return files;
}

/** The content root of a page: doc body, blog post, Markdown page or React page. */
function contentRoot($, rel) {
  // The home page keeps its banner (name, title, positioning line) above <main>.
  if (rel === 'index.html') return $('.main-wrapper').first();
  for (const selector of ['.theme-doc-markdown', 'main article', 'main']) {
    const node = $(selector).first();
    if (node.length) return node;
  }
  return null;
}

function absolute(href, pageUrl) {
  if (!href || /^(mailto:|tel:|data:)/.test(href)) return href;
  try {
    return new URL(href, pageUrl).href;
  } catch {
    return href;
  }
}

/** Rewrite Docusaurus markup into plain HTML that converts cleanly. */
function simplify($, root, pageUrl) {
  // Content a component renders only for this copy (all code tabs, for example).
  root.find('[data-md-only]').removeAttr('hidden');

  root.find([
    'script', 'style', 'svg', 'button', 'nav', 'footer', '.hash-link',
    '.theme-doc-toc-mobile', '.theme-doc-footer', '.theme-doc-breadcrumbs',
    '.theme-edit-this-page', '.pagination-nav', '[data-md-skip]', '[aria-hidden="true"]',
  ].join(',')).remove();

  // A component can say what its element means in plain text (a status badge, for example).
  root.find('[data-md-text]').each((_, el) => {
    $(el).replaceWith(`<p>${$(el).attr('data-md-text')}</p>`);
  });
  root.find('[data-md-code]').each((_, el) => {
    const code = $('<code></code>').text($(el).attr('data-md-code'));
    $(el).replaceWith($('<p></p>').append(code));
  });

  // Definition lists (the case header) read best as "Label: value" bullets.
  root.find('dl').each((_, el) => {
    const items = $(el).find('dt').map((__, dt) => {
      const value = $(dt).next('dd').html() || '';
      return `<li><strong>${$(dt).text().trim()}:</strong> ${value}</li>`;
    }).get();
    $(el).replaceWith(`<ul>${items.join('')}</ul>`);
  });

  root.find('summary').each((_, el) => {
    $(el).replaceWith(`<p><strong>${$(el).text().trim()}</strong></p>`);
  });

  root.find('[data-md-note]').each((_, el) => {
    const note = $(el).attr('data-md-note');
    $(el).replaceWith(
      `<blockquote><p><strong>Interactive element, available on <a href="${pageUrl}">the web page</a>.</strong> ${note}</p></blockquote>`,
    );
  });

  // Tabs: keep every panel, each under its tab label.
  root.find('.tabs-container').each((_, el) => {
    const labels = $(el).find('[role="tab"]').map((__, t) => $(t).text().trim()).get();
    $(el).find('[role="tablist"]').remove();
    $(el).find('[role="tabpanel"]').each((i, panel) => {
      if (labels[i]) $(panel).prepend(`<p><strong>${labels[i]}</strong></p>`);
    });
  });

  // Admonitions become block quotes that start with their title.
  root.find('.theme-admonition').each((_, el) => {
    const heading = $(el).children().first();
    const title = heading.text().trim();
    const body = $(el).children().last().html() || '';
    $(el).replaceWith(`<blockquote><p><strong>${title}.</strong></p>${body}</blockquote>`);
  });

  // Prism splits code into one span per line; rebuild plain code with its language.
  root.find('pre').each((_, el) => {
    const pre = $(el);
    const container = pre.closest('[class*="codeBlockContainer"]');
    const classes = `${pre.attr('class') || ''} ${container.attr('class') || ''}`;
    const language = pre.attr('data-md-lang') || (classes.match(/language-([\w-]+)/) || [])[1] || '';
    const lines = pre.find('.token-line');
    const code = lines.length
      ? lines.map((__, line) => $(line).text()).get().join('\n')
      : pre.text();
    const title = container.find('[class*="codeBlockTitle"]').first().text().trim();
    const block = $('<pre><code></code></pre>');
    block.find('code').text(code.replace(/\n+$/, ''));
    if (language) block.find('code').addClass(`language-${language}`);
    const target = container.length ? container : pre;
    target.replaceWith(title ? `<p><strong>${title}</strong></p>${$.html(block)}` : block);
  });

  // A card is a link wrapped around a title and its description. In Markdown the
  // title becomes a linked heading and the rest follows as plain paragraphs.
  root.find('a[href]').filter((_, el) => $(el).children('span, div, p, h2, h3, h4').length > 1).each((_, el) => {
    const a = $(el);
    const parts = a.children().map((__, child) => $(child).text().trim()).get().filter(Boolean);
    const titleIndex = parts.length > 2 ? 1 : 0;
    const [title] = parts.splice(titleIndex, 1);
    a.replaceWith(
      `<h3><a href="${a.attr('href')}">${title}</a></h3>${parts.map((p) => `<p>${p}</p>`).join('')}`,
    );
  });

  // Buttons side by side, with only CSS between them.
  root.find('a + a').each((_, el) => {
    $(el).before(' · ');
  });

  // "Link" followed directly by its note, with only CSS between them.
  root.find('li > a + span, li > a + small').each((_, el) => {
    $(el).before(': ');
  });

  root.find('a[href]').each((_, el) => {
    const a = $(el);
    if (!a.text().trim() && !a.find('img').length) {
      a.remove();
      return;
    }
    a.attr('href', absolute(a.attr('href'), pageUrl));
  });
  root.find('img[src]').each((_, el) => {
    $(el).attr('src', absolute($(el).attr('src'), pageUrl));
  });
}

async function convert(html) {
  const file = await toMarkdown.process(html);
  return String(file).replace(/\n{3,}/g, '\n\n').trim();
}

/** Section headings and order come from the published sidebars, not a second list. */
async function readNavigation(files) {
  const order = [];
  const section = new Map();
  const add = (href, label) => {
    const key = href.replace(/#.*$/, '').replace(/\/$/, '');
    if (section.has(key)) return;
    section.set(key, label);
    order.push(key);
  };

  for (const rel of files.filter((f) => f.startsWith('docs/'))) {
    const $ = cheerio.load(await fs.readFile(path.join(BUILD, rel), 'utf8'));
    let current = 'Portfolio';
    $('.theme-doc-sidebar-menu li').each((_, li) => {
      const item = $(li);
      if ((item.attr('class') || '').includes('sidebar-section')) {
        current = item.text().trim();
        return;
      }
      const link = item.children('a').first();
      if (link.length) add(link.attr('href'), current);
    });
  }

  const api = files.find((f) => f === 'api.html');
  if (api) {
    const $ = cheerio.load(await fs.readFile(path.join(BUILD, api), 'utf8'));
    $('a[href]').each((_, a) => {
      const href = $(a).attr('href');
      if (/^\/[^/]+\/api(\/|$)/.test(href) && !href.includes('specification')) add(href, 'API Reference');
    });
  }
  return {order, section};
}

function sectionFor(pathname, nav) {
  const key = pathname.replace(/\/$/, '');
  if (nav.section.has(key)) return nav.section.get(key);
  if (/\/api(\/|$)/.test(pathname)) return 'API Reference';
  if (/\/articles\//.test(pathname)) return 'Blog';
  return 'About';
}

const SECTION_ORDER = ['About', 'Start here', 'Knowledge Systems & AI', 'Documentation', 'API Reference', 'How I Work', 'Blog'];

async function main() {
  const files = (await listHtml(BUILD)).filter((rel) => !SKIP.some((re) => re.test(rel)));
  const nav = await readNavigation(files);
  const pages = [];

  for (const rel of files) {
    const html = await fs.readFile(path.join(BUILD, rel), 'utf8');
    const $ = cheerio.load(html);
    if (/noindex/.test($('meta[name="robots"]').attr('content') || '')) continue;

    const url = $('link[rel="canonical"]').attr('href');
    const root = contentRoot($, rel);
    if (!url || !root) continue;

    simplify($, root, url);
    // Heading anchors as published, so a search result can link to its section.
    // An API endpoint heading has no id of its own; its section element does.
    const headings = root.find('h2, h3').map((_, h) => ({
      text: $(h).text().replace(/\s+/g, ' ').trim(),
      id: $(h).attr('id') || $(h).parentsUntil(root).filter('[id]').first().attr('id'),
    })).get().filter((h) => h.id && !h.id.startsWith('__'));
    // React leaves empty comments between adjacent text nodes; they carry nothing.
    let markdown = await convert($.html(root).replace(/<!--[\s\S]*?-->/g, ''));
    const pageTitle = rel === 'index.html'
      ? `${$('header h1').first().text().trim()}, ${$('header h1').prev('p').text().trim()}`
      : $('meta[property="og:title"]').attr('content') || $('title').text();
    const title = pageTitle
      .replace(/\s*\|\s*Dmitrii Zhukov$/, '')
      .replace(/^(.+) \| DZ API$/, 'DZ API: $1')
      .trim();

    // Every copy starts with its H1. A short label above the heading moves below
    // it (the job title on the home page), or goes (the API section labels).
    const h1 = markdown.search(/^# /m);
    if (h1 > 0 && h1 < 80) {
      const label = markdown.slice(0, h1).trim();
      const [heading, ...rest] = markdown.slice(h1).split('\n');
      markdown = rel.startsWith('api') ? markdown.slice(h1) : [heading, '', label, ...rest].join('\n');
    }
    if (!markdown.startsWith('# ')) markdown = `# ${title}\n\n${markdown}`;

    const pathname = new URL(url).pathname;
    const mdRel = rel === 'index.html' ? 'index.md' : rel.replace(/\.html$/, '.md');

    pages.push({
      title,
      description: $('meta[name="description"]').attr('content') || '',
      section: sectionFor(pathname, nav),
      url,
      markdown_url: rel === 'index.html' ? `${url.replace(/\/$/, '')}/index.md` : `${url}.md`,
      words: markdown.split(/\s+/).filter(Boolean).length,
      headings,
      markdown,
      rel: mdRel,
    });
  }

  // Section order first, then the order of the sidebars, then the URL.
  const rank = (p) => {
    const section = SECTION_ORDER.indexOf(p.section);
    const position = nav.order.indexOf(new URL(p.url).pathname.replace(/\/$/, ''));
    return [section === -1 ? 99 : section, position === -1 ? 999 : position];
  };
  pages.sort((a, b) => {
    const [as, ap] = rank(a);
    const [bs, bp] = rank(b);
    return as - bs || ap - bp || a.url.localeCompare(b.url);
  });

  for (const page of pages) {
    const front = [
      '---',
      `title: ${JSON.stringify(page.title)}`,
      page.description ? `description: ${JSON.stringify(page.description)}` : null,
      `source: ${page.url}`,
      `section: ${JSON.stringify(page.section)}`,
      '---',
      '',
    ].filter((line) => line !== null).join('\n');
    await fs.writeFile(path.join(BUILD, page.rel), `${front}\n${page.markdown}\n`);
  }

  const home = pages.find((p) => p.rel === 'index.md');
  const site = home ? home.url : '';

  const full = pages.map((p) => {
    const [heading, ...rest] = p.markdown.split('\n');
    return [heading, '', `Source: ${p.url}`, `Section: ${p.section}`, ...rest].join('\n');
  });
  await fs.writeFile(
    path.join(BUILD, 'llms-full.txt'),
    `# Dmitrii Zhukov: portfolio, full text\n\n> Every published page of ${site} as Markdown, in reading order. ` +
      `Each page also has its own copy: add .md to its URL.\n\n${full.join('\n\n---\n\n')}\n`,
  );

  await fs.mkdir(path.join(BUILD, 'mcp'), {recursive: true});
  await fs.writeFile(
    path.join(BUILD, 'mcp', 'pages.json'),
    JSON.stringify({
      generated_at: new Date().toISOString(),
      site,
      pages: pages.map(({rel, ...page}) => page),
    }),
  );

  const words = pages.reduce((sum, p) => sum + p.words, 0);
  console.log(`Markdown copies: ${pages.length} pages, ${words.toLocaleString('en-US')} words.`);
  console.log('Wrote build/llms-full.txt and build/mcp/pages.json.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
