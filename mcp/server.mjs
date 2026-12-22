#!/usr/bin/env node
/**
 * A read-only MCP server for the portfolio of Dmitrii Zhukov.
 *
 * It serves the pages exactly as the site publishes them. The site build writes
 * every page as Markdown into mcp/pages.json (scripts/build-markdown-copies.mjs);
 * this server reads that file from the live site, or from a local build, and
 * offers three tools: list_pages, search_portfolio and read_page.
 *
 * Search uses the BM25 retriever of the Documentation Assistant, the same code
 * the eval suite in evals/ runs in CI. The assistant, the evals and this server
 * rank passages the same way, so a fix proven by an eval holds here too.
 *
 *   node mcp/server.mjs                        pages from the live site
 *   node mcp/server.mjs --source ./build       pages from a local build
 *   DZ_PORTFOLIO_SOURCE=<url or path> node mcp/server.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {z} from 'zod';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIVE = 'https://thenameisdmitry.github.io/KBDZ/mcp/pages.json';
const LOCAL_BUILD = path.join(HERE, '..', 'build');

// The retriever lives with the site, whose package.json declares no module type.
// Importing it from its source text keeps one copy of the ranking code and spares
// every start the module-type warning Node would print to the client's log.
const retrievalSource = await fs.readFile(
  path.join(HERE, '..', 'src', 'components', 'DocsAssistant', 'retrieval.js'),
  'utf8',
);
const {buildIndex, search, composeAnswer} = await import(
  `data:text/javascript;base64,${Buffer.from(retrievalSource).toString('base64')}`
);

function log(message) {
  // stdout carries the protocol; anything for people goes to stderr.
  process.stderr.write(`[dz-portfolio] ${message}\n`);
}

function sourceArgument() {
  const flag = process.argv.indexOf('--source');
  if (flag !== -1 && process.argv[flag + 1]) return process.argv[flag + 1];
  return process.env.DZ_PORTFOLIO_SOURCE || null;
}

async function readSource(source) {
  if (/^https?:\/\//.test(source)) {
    const response = await fetch(source, {headers: {accept: 'application/json'}});
    if (!response.ok) throw new Error(`${source} returned ${response.status}`);
    return response.json();
  }
  const stat = await fs.stat(source);
  const file = stat.isDirectory() ? path.join(source, 'mcp', 'pages.json') : source;
  return JSON.parse(await fs.readFile(file, 'utf8'));
}

/** The live site first; a local build if the site cannot be reached. */
async function loadPortfolio() {
  const explicit = sourceArgument();
  const candidates = explicit ? [explicit] : [LIVE, LOCAL_BUILD];
  const errors = [];
  for (const source of candidates) {
    try {
      const data = await readSource(source);
      log(`${data.pages.length} pages from ${source}, built ${data.generated_at}`);
      return data;
    } catch (error) {
      errors.push(`${source}: ${error.message}`);
    }
  }
  throw new Error(`No portfolio data. Tried ${errors.join('; ')}`);
}

/**
 * Markdown to the words a reader sees: link text without its URL, no emphasis,
 * quote or heading marks. Underscores inside words stay: they are identifiers
 * such as BASE_URL in the API examples.
 */
function plain(markdown) {
  return markdown
    .replace(/^```.*$/gm, '')
    .replace(/^\|?[\s|:-]+\|[\s|:-]*$/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|`/g, '')
    .replace(/(^|[\s(])_([^_\n]+)_(?=[\s.,;:)]|$)/g, '$1$2')
    .replace(/\\([\\`*_{}[\]()#+\-.!|])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

const SNIPPET_CHARS = 420;

/** The passage the retriever picked, cut at a word boundary if a table made it long. */
function snippet(passage) {
  if (passage.length <= SNIPPET_CHARS) return passage;
  return `${passage.slice(0, SNIPPET_CHARS).replace(/\s+\S*$/, '')} …`;
}

/**
 * One passage per section (H2 or H3), plus the page's opening text. Anchors come
 * from the published page, so a result links to the exact heading.
 */
function chunkPage(page) {
  const anchors = new Map((page.headings || []).map((h) => [h.text, h.id]));
  const chunks = [];
  let current = {heading: page.title, anchor: null, lines: []};
  const flush = () => {
    const body = current.lines.join('\n').trim();
    if (body) chunks.push({...current, body});
  };

  for (const line of page.markdown.split('\n')) {
    const match = line.match(/^(#{1,3}) (.+)$/);
    if (match && match[1].length > 1) {
      flush();
      const heading = match[2].trim();
      current = {heading, anchor: anchors.get(plain(heading)) || null, lines: []};
    } else if (!(match && match[1].length === 1)) {
      current.lines.push(line);
    }
  }
  flush();

  return chunks.map((chunk) => ({
    // The fields the shared retriever reads: heading, text and source.
    heading: chunk.heading === page.title ? page.title : `${page.title} › ${plain(chunk.heading)}`,
    text: plain(chunk.body),
    source: page.title,
    markdown: chunk.body,
    sectionHeading: chunk.heading,
    url: chunk.anchor ? `${page.url}#${chunk.anchor}` : page.url,
    page,
  }));
}

let portfolio = null;

async function getPortfolio() {
  if (!portfolio) {
    const data = await loadPortfolio();
    const chunks = data.pages.flatMap(chunkPage);
    portfolio = {...data, chunks, index: buildIndex(chunks)};
  }
  return portfolio;
}

/** Accepts a URL, a path, a .md URL, a slug or part of a title. */
function findPage(pages, reference) {
  const wanted = reference.trim();
  const normalize = (value) =>
    decodeURIComponent(value)
      .replace(/^https?:\/\/[^/]+/, '')
      .replace(/#.*$/, '')
      .replace(/(\/index)?\.md$/, '')
      .replace(/\/$/, '')
      .toLowerCase();

  const key = normalize(wanted);
  const byPath = pages.find((p) => normalize(p.url) === key || normalize(p.url).endsWith(`/${key.replace(/^\//, '')}`));
  if (byPath) return {page: byPath};

  const lower = wanted.toLowerCase();
  const byTitle = pages.filter((p) => p.title.toLowerCase().includes(lower));
  if (byTitle.length === 1) return {page: byTitle[0]};
  return {candidates: byTitle.length ? byTitle : []};
}

function text(value) {
  return {content: [{type: 'text', text: value}]};
}

function failure(value) {
  return {content: [{type: 'text', text: value}], isError: true};
}

const server = new McpServer(
  {name: 'dz-portfolio', title: 'Dmitrii Zhukov: portfolio', version: '1.0.0'},
  {
    instructions:
      'The portfolio of Dmitrii Zhukov, Knowledge Architect and Lead Technical Writer: ' +
      'case studies, product guides, a REST API reference, and work on knowledge bases ' +
      'that AI assistants answer from. Use search_portfolio to find the passage that ' +
      'answers a question, read_page for a whole page, and list_pages to see what exists. ' +
      'Every result carries the URL of the published page: cite it.',
  },
);

server.registerTool(
  'list_pages',
  {
    title: 'List portfolio pages',
    description:
      'List every published page of the portfolio, grouped by site section, with its URL, ' +
      'length in words and a one-line description. Optionally limit the list to one section.',
    inputSchema: {
      section: z
        .string()
        .optional()
        .describe('Only pages in this section, for example "API Reference" or "Knowledge Systems & AI".'),
    },
    annotations: {readOnlyHint: true, idempotentHint: true, openWorldHint: false},
  },
  async ({section}) => {
    const {pages, site, generated_at: builtAt} = await getPortfolio();
    const selected = section
      ? pages.filter((p) => p.section.toLowerCase() === section.toLowerCase())
      : pages;
    if (!selected.length) {
      const sections = [...new Set(pages.map((p) => p.section))].join(', ');
      return failure(`No section called "${section}". Sections: ${sections}.`);
    }

    const lines = [`${selected.length} pages from ${site} (built ${builtAt.slice(0, 10)}).`];
    let current = null;
    for (const page of selected) {
      if (page.section !== current) {
        current = page.section;
        lines.push('', `## ${current}`);
      }
      lines.push(`- ${page.title} (${page.words} words): ${page.url}`);
      if (page.description) lines.push(`  ${page.description}`);
    }
    return text(lines.join('\n'));
  },
);

server.registerTool(
  'search_portfolio',
  {
    title: 'Search the portfolio',
    description:
      'Search every page of the portfolio and return the best-matching sections, each with ' +
      'the passage that matches, its score and a link to the exact heading. Ranking is BM25 ' +
      'over the published text: use the words the answer would contain. To read a whole ' +
      'section, pass its page and heading to read_page.',
    inputSchema: {
      query: z.string().min(2).describe('A question or the key words of what you are looking for.'),
      limit: z.number().int().min(1).max(10).optional().describe('How many sections to return. Default 5.'),
      section: z
        .string()
        .optional()
        .describe('Only search one site section, for example "API Reference". Pages that discuss the docs can outrank the docs themselves; this keeps them apart.'),
    },
    annotations: {readOnlyHint: true, idempotentHint: true, openWorldHint: false},
  },
  async ({query, limit = 5, section}) => {
    const {index, pages} = await getPortfolio();
    if (section && !pages.some((p) => p.section.toLowerCase() === section.toLowerCase())) {
      const sections = [...new Set(pages.map((p) => p.section))].join(', ');
      return failure(`No section called "${section}". Sections: ${sections}.`);
    }
    const ranked = search(query, index);
    const queryTerms = ranked.queryTerms;
    const results = section
      ? ranked.results.filter((r) => r.chunk.page.section.toLowerCase() === section.toLowerCase())
      : ranked.results;
    if (!results.length) {
      return text(`Nothing in the portfolio matches "${query}". Try other words, or list_pages.`);
    }

    const lines = [`Top ${Math.min(limit, results.length)} of ${results.length} matching sections for "${query}":`];
    results.slice(0, limit).forEach((result, i) => {
      const {passage, verdict} = composeAnswer(query, [result], queryTerms);
      lines.push(
        '',
        `${i + 1}. ${result.chunk.heading}`,
        `   ${result.chunk.url}`,
        `   score ${result.score.toFixed(2)}, matches ${result.matched.length} of ${queryTerms.length} query terms (${verdict})`,
        `   ${snippet(passage)}`,
      );
    });
    return text(lines.join('\n'));
  },
);

server.registerTool(
  'read_page',
  {
    title: 'Read a portfolio page',
    description:
      'Return one page of the portfolio as Markdown. Accepts the page URL (with or without .md), ' +
      'its path, its last path segment, or part of its title. Pass a heading to get only that section.',
    inputSchema: {
      page: z.string().min(1).describe('URL, path, slug or part of the title, for example "permission-aware-kb".'),
      heading: z.string().optional().describe('Only the section with this heading, for example "Testing".'),
    },
    annotations: {readOnlyHint: true, idempotentHint: true, openWorldHint: false},
  },
  async ({page: reference, heading}) => {
    const {pages, chunks} = await getPortfolio();
    const {page, candidates} = findPage(pages, reference);
    if (!page) {
      const hint = candidates.length
        ? `Several pages match: ${candidates.map((p) => `${p.title} (${p.url})`).join('; ')}.`
        : 'Use list_pages to see what exists.';
      return failure(`No single page matches "${reference}". ${hint}`);
    }

    const header = `Source: ${page.url}\nSection: ${page.section}\n\n`;
    if (!heading) return text(`${header}${page.markdown}`);

    const wanted = heading.toLowerCase();
    const section = chunks.find((c) => c.page === page && plain(c.sectionHeading).toLowerCase().includes(wanted));
    if (!section) {
      const headings = chunks.filter((c) => c.page === page).map((c) => plain(c.sectionHeading));
      return failure(`"${page.title}" has no section "${heading}". Its sections: ${headings.join('; ')}.`);
    }
    return text(`Source: ${section.url}\nSection: ${page.section}\n\n## ${section.sectionHeading}\n\n${section.markdown}`);
  },
);

await server.connect(new StdioServerTransport());
log('ready on stdio');
