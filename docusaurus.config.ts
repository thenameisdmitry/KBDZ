import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Dmitrii Zhukov',
  tagline: "Knowledge Architect and Lead Technical Writer. I design knowledge bases for people and AI assistants: a single source of truth, access rights based on product roles, and answers verified by automated tests.",
  favicon: 'img/Label.png',

  // Set the production url of your site here
  url: 'https://thenameisdmitry.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/KBDZ/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'thenameisdmitry', // Usually your GitHub org/user name.
  projectName: 'KBDZ', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Fills in "N min read · N words" on case pages. See the plugin file.
          remarkPlugins: [require('./src/remark/word-count')],
          sidebarCollapsible: true,
          sidebarCollapsed: false,
          // Shown as "View source on GitHub" (see src/theme/EditThisPage).
          editUrl: 'https://github.com/thenameisdmitry/KBDZ/blob/main/',
        },
        blog: {
          routeBasePath: 'articles',
          blogSidebarCount: 1,
          postsPerPage: 10,
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl:
          //  'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // Docs instance that hosts the reference generated from the OpenAPI spec.
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'apiSpec',
        path: 'docs-api-spec',
        routeBasePath: 'api/specification',
        sidebarPath: './sidebarsApiSpec.ts',
        docItemComponent: '@theme/ApiItem',
      },
    ],
    // Generator: reads static/openapi/dz-api.yaml, writes MDX into docs-api-spec.
    // Regenerate with: npm run gen-api
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'openapi',
        docsPluginId: 'apiSpec',
        config: {
          dz: {
            specPath: 'static/openapi/dz-api.yaml',
            outputDir: 'docs-api-spec',
            sidebarOptions: {
              groupPathsBy: 'tag',
              categoryLinkSource: 'tag',
            },
          },
        },
      },
    ],
  ],

  themes: [
    'docusaurus-theme-openapi-docs',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: true,
        indexDocs: true,
        indexPages: true,
        docsRouteBasePath: ['/docs', '/api/specification'],
        blogRouteBasePath: '/articles',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        searchBarShortcut: true,
        searchBarShortcutHint: false,
      },
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/social-card.png',
    colorMode: {
      // Dark is the identity of the site; light is there for readers who want it.
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
navbar: {
  title: 'Home',
  logo: {
    alt: 'Label',
    src: 'img/Label.png',
  },
  items: [
    {
      label: 'Portfolio',
      position: 'left',
      to: '/docs/portfolio/portfolio-overview',
      activeBasePath: '/docs/portfolio',
    },
    {
      label: 'API',
      position: 'left',
      to: '/api',
      activeBasePath: '/api',
    },
    {
      label: 'My Expertise',
      position: 'left',
      to: '/expertise',
    },
    {
      href: 'https://github.com/thenameisdmitry/',
      label: 'DZ GitHub',
      position: 'right',
    },
    {
      type: 'search',
      position: 'right',
    },
  ],
},
    footer: {
      style: 'light',
      links: [
        {label: 'Blog', to: '/blog'},
        {label: 'LinkedIn', href: 'https://www.linkedin.com/in/dmitrii-zhukov-71b94222b/'},
        {label: 'GitHub', href: 'https://github.com/thenameisdmitry/'},
        {label: 'Email', href: 'mailto:storiesbydz@gmail.com'},
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Dmitrii Zhukov. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
