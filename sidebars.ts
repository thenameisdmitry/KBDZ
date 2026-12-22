import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Portfolio navigation.
 *
 * Four sections, each introduced by a heading that is a label, not a link:
 * where to start, the knowledge and AI work, the documentation itself, and how
 * I work. The AI section comes first after the introduction because it is the
 * newest and strongest material.
 *
 * The Emlid test assignment is deliberately absent: it is an unlisted page,
 * reachable only by direct link.
 */

/** A non-clickable section heading in the sidebar. */
const section = (label: string) => ({
  type: 'html' as const,
  value: label,
  className: 'sidebar-section',
  defaultStyle: true,
});

const sidebars: SidebarsConfig = {
  portfolioSidebar: [
    section('Start here'),
    {
      type: 'doc',
      id: 'portfolio/portfolio-overview',
      label: 'How to Read This Portfolio',
    },

    section('Knowledge Systems & AI'),
    'portfolio/permission-aware-kb',
    'portfolio/ai-retrieval',
    'portfolio/docs-assistant',
    'portfolio/retrieval-pipeline',
    'portfolio/rag-evaluation',
    'portfolio/portfolio-mcp',

    section('Documentation'),
    {
      type: 'category',
      label: 'Product Guides',
      collapsed: false,
      link: {type: 'doc', id: 'portfolio/guides'},
      items: [
        'portfolio/Case-1-Algo-Recon',
        'portfolio/Case-2-Approver-App',
        'portfolio/Case-3-GL-Manager',
        'portfolio/Case-4-Optimizer',
        'portfolio/Case-5-Transaction-Matching',
      ],
    },
    {
      type: 'doc',
      id: 'portfolio/releasenotes',
      label: 'Release Notes',
    },
    {
      type: 'doc',
      id: 'portfolio/dz-pipeline-simulator',
      label: 'Data Platform Docs',
    },
    {
      type: 'link',
      label: 'API Reference',
      href: '/api',
    },

    section('How I Work'),
    {
      type: 'doc',
      id: 'portfolio/How-I-Work',
      label: 'Operating Model',
    },
    {
      type: 'doc',
      id: 'portfolio/team-rebuild',
      label: 'Rebuilding the Team',
    },
    {
      type: 'doc',
      id: 'portfolio/code-samples',
      label: 'Automation Scripts',
    },
  ],
};

export default sidebars;
