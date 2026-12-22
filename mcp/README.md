# Portfolio MCP Server

**Portfolio MCP Server** is a read-only [Model Context Protocol](https://modelcontextprotocol.io)
server for this portfolio. It allows Claude, or any other MCP client, to answer questions
about the portfolio: the assistant searches the published pages and answers with links to
them.

The server provides the following tools:

| Tool | Description |
| --- | --- |
| `list_pages` | Returns every published page, grouped by website section, with its URL and length. |
| `search_portfolio` | Returns the sections that best match a question: the passage, its score, and a link to the exact heading. |
| `read_page` | Returns one page as Markdown, or one section of it. Accepts a URL, a path, a slug, or part of a title. |

## Setting Up the Server

The server requires Node.js 20 or later. To install the server and check that it works,
run the following commands:

```bash
git clone https://github.com/thenameisdmitry/KBDZ.git
cd KBDZ/mcp
npm install
npm run check    # starts the server, calls each tool, and reports the result
```

### Claude Code

To connect the server to Claude Code, run the following command:

```bash
claude mcp add dz-portfolio -- node /absolute/path/to/KBDZ/mcp/server.mjs
```

### Claude Desktop and Other Clients

For clients that use a JSON configuration, add the following entry:

```json
{
  "mcpServers": {
    "dz-portfolio": {
      "command": "node",
      "args": ["/absolute/path/to/KBDZ/mcp/server.mjs"]
    }
  }
}
```

After the server is connected, ask the assistant a question about the portfolio, for
example: "How does this portfolio prevent an AI assistant from quoting pages that a reader
cannot open?" or "Show me the Python example for creating an account in the DZ API."

## Page Source

The website build writes every published page as Markdown to `mcp/pages.json`
([scripts/build-markdown-copies.mjs](../scripts/build-markdown-copies.mjs)). The server
reads this file from the live website. If the website is not available, the server reads the
local build in `../build`. To select the source manually, use one of the following
commands:

```bash
node server.mjs --source ../build                  # a local build (run npm run build in the repository root)
DZ_PORTFOLIO_SOURCE=https://example.com/pages.json node server.mjs
```

The same build also publishes each page as Markdown at its own URL with the `.md` extension,
and all pages in one file at [llms-full.txt](https://thenameisdmitry.github.io/KBDZ/llms-full.txt).

## Search Logic

Search uses the BM25 retriever of the
[Documentation Assistant](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/docs-assistant).
The eval suite in [evals/](../evals) runs the same code on every pull request. One passage
is one section of a page.

BM25 is a lexical method: it compares the words of the question with the words of the page
and does not interpret their meaning. Therefore,
a question that uses the same terms as the page receives the best results. This limitation
is intentional, because it is the same limitation that the eval suite measures.

> [!NOTE]
> The server does not send data anywhere. It reads public pages and does not require an
> API key.
