/**
 * Counts the words a reader actually reads on a page and hands the number to
 * the <CaseHeader> component, which turns it into "N min read · N words".
 *
 * What counts: prose, headings, lists, tables, inline code, and Markdown
 * written inside components (the reasoning in a <Decision>, for example).
 * What does not: fenced code blocks, imports, and JSX attribute values.
 *
 * Doing this at build time means the figure is never typed by hand, so it
 * cannot fall out of step with the text.
 */

const SKIP = new Set(['code', 'mdxjsEsm', 'mdxFlowExpression', 'mdxTextExpression', 'yaml', 'toml']);

function countWords(text) {
  const tokens = text.split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t));
  return tokens.length;
}

function collect(node) {
  if (!node || SKIP.has(node.type)) return 0;
  if (node.type === 'text' || node.type === 'inlineCode') return countWords(node.value || '');
  if (!Array.isArray(node.children)) return 0;
  return node.children.reduce((sum, child) => sum + collect(child), 0);
}

function findHeaders(node, found = []) {
  if (!node) return found;
  if (node.type === 'mdxJsxFlowElement' && node.name === 'CaseHeader') found.push(node);
  (node.children || []).forEach((child) => findHeaders(child, found));
  return found;
}

module.exports = function wordCount() {
  return (tree) => {
    const headers = findHeaders(tree);
    if (headers.length === 0) return;
    const words = collect(tree);
    headers.forEach((header) => {
      header.attributes = (header.attributes || []).filter((a) => a.name !== 'words');
      header.attributes.push({type: 'mdxJsxAttribute', name: 'words', value: String(words)});
    });
  };
};
