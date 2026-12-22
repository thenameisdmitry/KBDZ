import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import type {Props} from '@theme/EditThisPage';

/**
 * Replaces "Edit this page" with two links: the page's source on GitHub, and
 * its Markdown copy.
 *
 * The portfolio is written docs-as-code, so the Markdown behind each page is
 * part of the evidence. Readers are not expected to edit it, only to read it.
 * The Markdown copy is written by scripts/build-markdown-copies.mjs after the
 * build, so the component renders it as a plain link. Unlisted pages get no copy,
 * so they get no link. (Edit links are configured for docs only, so this
 * component always renders inside a doc.)
 */
export default function EditThisPage({editUrl}: Props): React.ReactElement {
  const {pathname} = useLocation();
  const {metadata} = useDoc();
  const markdownUrl = `${pathname.replace(/\/$/, '')}.md`;

  return (
    <span style={{display: 'inline-flex', flexWrap: 'wrap', gap: '0.4em 1.4em'}}>
      <Link to={editUrl} className={ThemeClassNames.common.editThisPage}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{marginRight: '0.4em', verticalAlign: '-3px'}}>
          <path
            fill="currentColor"
            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
          />
        </svg>
        View source on GitHub
      </Link>
      {!metadata.unlisted && (
        <a href={markdownUrl} type="text/markdown">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{marginRight: '0.4em', verticalAlign: '-3px'}}>
            <path
              fill="currentColor"
              d="M14.85 3H1.15C.52 3 0 3.52 0 4.15v7.69C0 12.48.52 13 1.15 13h13.69c.64 0 1.15-.52 1.15-1.15v-7.7C16 3.52 15.48 3 14.85 3zM9 11H7V8L5.5 9.92 4 8v3H2V5h2l1.5 2L7 5h2v6zm2.99.5L9.5 8H11V5h2v3h1.5l-2.51 3.5z"
            />
          </svg>
          View as Markdown
        </a>
      )}
    </span>
  );
}
