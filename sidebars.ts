import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

export default {
  docs: [
    {
      label: '操作文档',
      type: 'category',
      link: {
        type: 'doc',
        id: 'docusaurus/docusaurus-guides', // 对应 docusaurus/introduction.mdx
      },
      items: [
        'docusaurus/docusaurus-deploy',
      ],
    },
    {
      label: '部署文档',
      type: 'category',
      link: {
        type: 'doc',
        id: 'deploy/deploy-guides', // 对应 open-api/introduction.mdx
      },
      items: [
        'deploy/deploy-config',
      ],
    },
    {
      label: 'Open API 接口文档',
      type: 'category',
      link: {
        type: 'doc',
        id: 'open-api/open-api-guides', // 对应 open-api/introduction.mdx
      },
      items: [
        'open-api/open-api-config',
      ],
    },
  ],
} satisfies SidebarsConfig
