import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'ZTA Core Distro',
  tagline: 'Production-hardened Zero Trust for DoD IL4/IL5 — identity, microsegmentation, policy, and evidence.',
  favicon: 'img/favicon.svg',
  url: process.env.SITE_URL || 'https://ztacore.github.io',
  baseUrl: process.env.BASE_URL || '/ztacore-distro/',
  organizationName: 'ztacore',
  projectName: 'ztacore-distro',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  markdown: {
    format: 'detect',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/ztacore/ztacore-distro/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'ZTA Core Distro',
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
        {to: '/docs/operations/air-gap-deployment', label: 'Air Gap', position: 'left'},
        {to: '/docs/development/fips-progress', label: 'FIPS', position: 'left'},
        {href: 'https://github.com/ztacore/ztacore-distro', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Architecture', to: '/docs/architecture/data-flows'},
            {label: 'Operations', to: '/docs/operations/fips-deployment-guide'},
            {label: 'Development', to: '/docs/development/fips-progress'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'GitHub', href: 'https://github.com/ztacore/ztacore-distro'},
            {label: 'Releases', href: 'https://github.com/ztacore/ztacore-distro/releases'},
            {label: 'Security', href: 'https://github.com/ztacore/ztacore-distro/blob/main/SECURITY.md'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ZTA Core. Apache 2.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'go', 'rust'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
