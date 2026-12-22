#!/usr/bin/env node
/**
 * Starts the server the way an MCP client does (over stdio), calls each tool
 * once, and fails if an answer is missing what it must contain.
 *
 *   npm run check                      against the live site
 *   npm run check -- --source ../build against a local build
 */
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const flag = process.argv.indexOf('--source');
const args = [path.join(HERE, 'server.mjs')];
if (flag !== -1) args.push('--source', path.resolve(process.argv[flag + 1]));

const client = new Client({name: 'dz-portfolio-check', version: '1.0.0'});
await client.connect(new StdioClientTransport({command: process.execPath, args, stderr: 'inherit'}));

const checks = [
  {tool: 'list_pages', args: {section: 'Knowledge Systems & AI'}, expect: ['permission-aware-kb', 'rag-evaluation']},
  {tool: 'search_portfolio', args: {query: 'How long is an idempotency key kept?', limit: 1, section: 'API Reference'}, expect: ['conventions#idempotency', '24 hours']},
  {tool: 'search_portfolio', args: {query: 'How does the assistant respect reader permissions?', limit: 3}, expect: ['permission-aware-kb#']},
  {tool: 'read_page', args: {page: 'permission-aware-kb', heading: 'Testing'}, expect: ['PERM-01']},
  {tool: 'read_page', args: {page: 'https://thenameisdmitry.github.io/KBDZ/api/accounts.md'}, expect: ['```python', 'Cannot be changed later']},
  {tool: 'read_page', args: {page: 'no-such-page'}, expect: ['list_pages'], error: true},
];

const {tools} = await client.listTools();
console.log(`Tools: ${tools.map((t) => t.name).join(', ')}`);

let failed = 0;
for (const check of checks) {
  const result = await client.callTool({name: check.tool, arguments: check.args});
  const output = result.content.map((c) => c.text).join('\n');
  const missing = check.expect.filter((needle) => !output.includes(needle));
  const errorOk = Boolean(result.isError) === Boolean(check.error);
  const ok = missing.length === 0 && errorOk;
  if (!ok) failed += 1;
  console.log(`${ok ? 'pass' : 'FAIL'}  ${check.tool} ${JSON.stringify(check.args)}`);
  if (!ok) console.log(`      missing: ${missing.join(', ') || '(none)'}; isError: ${Boolean(result.isError)}\n${output.slice(0, 600)}`);
}

await client.close();
console.log(failed ? `${failed} of ${checks.length} checks failed.` : `All ${checks.length} checks passed.`);
process.exit(failed ? 1 : 0);
