import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes } from 'prism-react-renderer'
import type { GiscusConfig } from './src/components/Comment'

// const beian = '闽ICP备2020017848号-3'
// const beian1 = '闽公网安备35021102000847号'

const config: Config = {
  title: 'Plus One 基于Semi Design 的简洁快速开发脚手架',
  url: 'https://plus-one.com',
  baseUrl: '/',
  favicon: 'img/logo_b.svg',
  organizationName: 'plus-one',
  projectName: 'plus-one-website',
  customFields: {
    bio: '道阻且长，行则将至',
    description:
      'Plus One 简洁快速开发脚手架',
  },
  scripts: [{ src: 'https://cdn.statuspage.io/se-v2.js', async: true }],
  themeConfig: {
    metadata: [
      {
        name: 'author',
        content: 'plus one',
      },
    ],
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    navbar: {
      logo: {
        alt: 'Plus One',
        src: 'img/logo_b.svg',
        srcDark: 'img/logo_w.svg',
      },
      hideOnScroll: true,
      items: [
        { label: 'Plus One', position: 'left', to: '/' },
        {
          label: '文档',
          position: 'right',
          to: 'docs/docusaurus-guides',
        },
        { label: '关于 Plus One', position: 'right', to: 'about' },

        // {
        //   type: 'localeDropdown',
        //   position: 'right',
        // },
      ],
    },
    // footer: {
    //   style: 'light',
    //   // links: [
    //   //   {
    //   //     title: '学习',
    //   //     items: [
    //   //       { label: '博客', to: 'blog' },
    //   //       { label: '归档', to: 'blog/archive' },
    //   //       { label: '实战项目', to: 'project' },
    //   //       { label: '前端示例', to: 'https://example.kuizuo.me' },
    //   //     ],
    //   //   },
    //   //   {
    //   //     title: '社交媒体',
    //   //     items: [
    //   //       { label: '关于我', to: '/about' },
    //   //       { label: 'GitHub', href: social.github.href },
    //   //       { label: 'Twitter', href: social.x.href },
    //   //       { label: '掘金', href: social.juejin.href },
    //   //       { label: 'Discord', href: social.discord.href },
    //   //     ],
    //   //   },
    //   //   {
    //   //     title: '网站',
    //   //     items: [
    //   //       { label: 'js反混淆', to: 'https://js-deobfuscator.kuizuo.me' },
    //   //       { label: 'cyberChef', to: 'https://gchq.github.io/CyberChef' },
    //   //       { label: 'api服务', to: 'https://api.kuizuo.me' },
    //   //       { label: '便民服务', to: 'https://service.kuizuo.me' },
    //   //       { label: '站点监控', to: 'https://uptime.kuizuo.me' },
    //   //     ],
    //   //   },
    //   //   {
    //   //     title: '更多',
    //   //     items: [
    //   //       { label: '友链', position: 'right', to: 'friends' },
    //   //       {
    //   //         html: `
    //   //           <a href="https://docusaurus.io" target="_blank" rel="noreferrer noopener">
    //   //             <img src="/img/buildwith.png" alt="build with docusaurus" width="120" height="50"/>
    //   //           </a>
    //   //           `,
    //   //       },
    //   //     ],
    //   //   },
    //   // ],
    //   copyright: `<p>Copyright © 2025 - ${new Date().getFullYear()} plus-one team. | Built with Docusaurus.</p>`,
    // },
    algolia: {
      appId: 'GV6YN1ODMO',
      apiKey: '50303937b0e4630bec4a20a14e3b7872',
      indexName: 'kuizuo',
    },
    prism: {
      theme: themes.oneLight,
      darkTheme: themes.oneDark,
      additionalLanguages: ['bash', 'json', 'java', 'python', 'php', 'graphql', 'rust', 'toml', 'protobuf', 'diff'],
      defaultLanguage: 'javascript',
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: { start: 'highlight-start', end: 'highlight-end' },
        },
        {
          className: 'code-block-error-line',
          line: 'This will error',
        },
      ],
    },
    giscus: {
      repo: 'kuizuo/blog',
      repoId: 'MDEwOlJlcG9zaXRvcnkzOTc2MjU2MTI=',
      category: 'General',
      categoryId: 'DIC_kwDOF7NJDM4CPK95',
      theme: 'light',
      darkTheme: 'dark_dimmed',
    } satisfies Partial<GiscusConfig>,
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    liveCodeBlock: { playgroundPosition: 'top' },
    zoom: {
      selector: '.markdown :not(em) > img',
      background: {
        light: 'rgb(255, 255, 255)',
        dark: 'rgb(50, 50, 50)',
      },
    },
  } satisfies Preset.ThemeConfig,
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          sidebarPath: 'sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: ['./src/css/custom.css', './src/css/tweet-theme.css'],
        },
        sitemap: {
          priority: 0.5,
        },
        gtag: {
          trackingID: 'G-S4SD5NXWXF',
          anonymizeIP: true,
        },
        debug: process.env.NODE_ENV === 'development',
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    'docusaurus-plugin-image-zoom',
    '@docusaurus/plugin-ideal-image',
    // ['docusaurus-plugin-baidu-tongji', { token: 'c9a3849aa75f9c4a4e65f846cd1a5155' }],
    [
      '@docusaurus/plugin-pwa',
      {
        debug: process.env.NODE_ENV === 'development',
        offlineModeActivationStrategies: ['appInstalled', 'standalone', 'queryString'],
        pwaHead: [
          { tagName: 'link', rel: 'icon', href: '/img/logo_b.svg' },
          { tagName: 'link', rel: 'manifest', href: '/manifest.json' },
          { tagName: 'meta', name: 'theme-color', content: '#2e27bb' },
        ],
      },
    ],
    async function tailwindcssPlugin() {
      return {
        name: 'docusaurus-tailwindcss',
        configurePostCss(postcssOptions) {
          // Appends TailwindCSS and AutoPrefixer.
          postcssOptions.plugins.push(require('tailwindcss'))
          postcssOptions.plugins.push(require('autoprefixer'))
          return postcssOptions
        },
      }
    },
    async function injectMotto() {
      return {
        name: 'docusaurus-motto',
        injectHtmlTags() {
          return {
            headTags: [
              {
                tagName: 'script',
                innerHTML: `
    (${function () {
      console.log(
        `%c Kz Blog %c https://github.com/kuizuo/blog`,
        'color: #fff; margin: 1em 0; padding: 5px 0; background: #2e27bb;',
        'margin: 1em 0; padding: 5px 0; background: #efefef;',
      )

      const motto = `
This Webisite Powered By Kz Blog.
Written by Docusaurus, Coding with Love.
--------
Love what you do and do what you love.
`

      if (document.firstChild?.nodeType !== Node.COMMENT_NODE) {
        document.prepend(document.createComment(motto))
      }
    }.toString()})();`,
              },
            ],
          }
        },
      }
    },
  ],
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'description',
        content: 'Plus-One 官网',
      },
    },
  ],
  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['zh-CN'],
  },
  onBrokenLinks: 'warn',
  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      useCssCascadeLayers: false,
    },
    experimental_faster: {
      ssgWorkerThreads: true,
      rspackBundler: true,
      rspackPersistentCache: true,
    },
  },
}

export default config
