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
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    '@docusaurus/theme-mermaid',
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {to: '/docs/', from: '/docs/introduction'},
          {to: '/docs/', from: '/docs/intro'},
        ],
      },
    ],
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: ({docPath}) =>
            docPath === 'intro.md'
              ? 'https://github.com/ztacore/ztacore-distro/edit/main/README.md'
              : `https://github.com/ztacore/ztacore-distro/edit/main/docs/${docPath}`,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      {name: 'keywords', content: 'zero trust, DoD, IL4, IL5, SPIFFE, SPIRE, Cilium, OPA, Gatekeeper, Cedar, OSCAL, NIST 800-53, FIPS, Kubernetes, air gap'},
      {name: 'theme-color', content: '#1f6feb'},
      {name: 'apple-mobile-web-app-capable', content: 'yes'},
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'ZTA Core',
      logo: {
        alt: 'ZTA Core logo',
        src: 'img/favicon.svg',
        width: 32,
        height: 32,
      },
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
        {to: '/docs/operations/air-gap-deployment', label: 'Air Gap', position: 'left'},
        {to: '/docs/development/fips-progress', label: 'FIPS', position: 'left'},
        {to: '/docs/architecture/data-flows', label: 'Architecture', position: 'left'},
        {
          href: 'https://github.com/ztacore/ztacore-distro',
          label: 'GitHub',
          position: 'right',
        },
        {
          href: 'https://github.com/ztacore/ztacore-distro/releases',
          label: 'Releases',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Introduction', to: '/docs'},
            {label: 'Architecture', to: '/docs/architecture/data-flows'},
            {label: 'Air-Gap Deployment', to: '/docs/operations/air-gap-deployment'},
            {label: 'FIPS Status', to: '/docs/development/fips-progress'},
          ],
        },
        {
          title: 'Operations',
          items: [
            {label: 'FIPS Deployment Guide', to: '/docs/operations/fips-deployment-guide'},
            {label: 'Cilium Troubleshooting', to: '/docs/operations/cilium-policy-troubleshooting'},
            {label: 'Cedar Policy Debugging', to: '/docs/operations/cedar-policy-debugging'},
            {label: 'SPIRE CA Rotation', to: '/docs/operations/spire-ca-rotation'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'GitHub', href: 'https://github.com/ztacore/ztacore-distro'},
            {label: 'Releases', href: 'https://github.com/ztacore/ztacore-distro/releases'},
            {label: 'Issues', href: 'https://github.com/ztacore/ztacore-distro/issues'},
            {label: 'Security', href: 'https://github.com/ztacore/ztacore-distro/blob/main/SECURITY.md'},
            {label: 'License (Apache 2.0)', href: 'https://github.com/ztacore/ztacore-distro/blob/main/LICENSE'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ZTA Core. Built with Docusaurus. Apache 2.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'go', 'rust', 'toml', 'hcl'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
