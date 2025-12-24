import BrowserOnly from '@docusaurus/BrowserOnly'
import Link from '@docusaurus/Link'
import { Linkedin, Youtube, Github } from '@styled-icons/boxicons-logos'
import { useEffect, useState } from 'react'
import { clsx } from 'clsx'

const products = [
  // {
  //   name: '在线考试',
  //   href: 'https://dyte.io/video-sdk',
  // },
  // {
  //   name: '编码比赛',
  //   href: 'https://dyte.io/voice-sdk',
  // },
  // {
  //   name: '成绩分析',
  //   href: 'https://dyte.io/live-streaming-sdk',
  // },
  // {
  //   name: '定价',
  //   href: 'https://dyte.io/pricing',
  // },
  // {
  //   name: 'Features',
  //   isAccordion: true,
  //   content: [
  //     {
  //       name: 'Plugins',
  //       href: 'https://dyte.io/features/plugin',
  //     },
  //   ],
  // },
]

const developers = [
  // {
  //   name: '开发人员门户',
  //   href: 'https://accounts.dyte.io/auth/login',
  // },
  // {
  //   name: '开发者文档',
  //   href: 'https://docs.dyte.io',
  // },
  // {
  //   name: '用例',
  //   href: 'https://dyte.io/showcase',
  // },
  // {
  //   name: 'API参考',
  //   href: '/api',
  // },
  // {
  //   name: '指南',
  //   href: '/guides',
  // },
]

const usecases = [
  // { name: '教育科技公司', href: 'https://dyte.io/use-cases/ed-tech' },
  // { name: 'HR科技公司', href: 'https://dyte.io/use-cases/telehealth' },
  // { name: '招聘公司', href: 'https://dyte.io/use-cases/hr-tech' },
  // { name: '国企', href: 'https://dyte.io/use-cases/fitness' },
  // { name: '外企', href: 'https://dyte.io/use-cases/social' },
  // { name: '银行/保险', href: 'https://dyte.io/use-cases/gaming' },
]

const company = [
  // { name: '关于我们', href: 'https://dyte.io/about' },
  // { name: '客户', href: 'https://dyte.io/customers' },
  // { name: '博客', href: 'https://dyte.io/blog' },
  // { name: '联系我们', href: 'https://dyte.io/contact' },
  // { name: 'FAQ', href: '/faq' },
]

const comparisons = [
  // { name: 'Plus vs SDUOJ', href: 'https://dyte.io/webrtc-alternative' },
]
//
// function Safety({ className }) {
//   return (
//     <div
//       className={clsx(
//         'flex max-w-[418px] flex-row text-clip rounded-2xl bg-white sm:flex-col sm:pb-8 sm:pr-0 lg:flex-row lg:pb-0 lg:pr-16 dark:bg-[#474747]',
//         className,
//       )}
//     >
//       <div className="font-jakarta flex flex-1 place-items-center justify-center rounded-2xl bg-white px-4 py-6 font-bold text-gray-500 dark:bg-[#474747] dark:text-white">
//         Your Security,
//         <br />
//         Our Priority.
//       </div>
//       <div className="flex flex-1 items-center justify-around px-6">
//         <img src="/img/soc-compliant-1.png" alt="SOC Compliant" />
//         <img src="/img/vector.png" alt="HIPAA Compliant" />
//         <img
//           style={{ width: '62px' }}
//           src="/img/gdpr_docs.png"
//           alt="GDPR compliant"
//         />
//       </div>
//     </div>
//   )
// }

function Status({ className }) {
  const [status, setStatus] = useState({
    indicator: 'none',
    description: '所有服务均在运行',
  })

  return (
    <Link
      href="https://status.dyte.io"
      className={clsx(
        'font-jakarta flex items-center gap-2 rounded-lg border border-transparent p-1 px-2 font-semibold text-gray-500 transition-colors hover:border-gray-400 hover:bg-white hover:no-underline dark:hover:bg-[#474747]',
        className,
      )}
      target="_blank"
    >
      <div
        className={clsx(
          'size-4 rounded-full bg-[#2DB002]',
          status.indicator === 'none' ? 'bg-[#2DB002]' : 'bg-yellow-500',
        )}
      >
      </div>
      <div>{status.description}</div>
    </Link>
  )
}

function Links({ name, links }) {
  // To control accordion in footer
  const [activeAccordion, setActiveAccordion] = useState(null)

  const toggleAccordion = (href) => {
    setActiveAccordion(prevAccordion =>
      prevAccordion === href ? null : href,
    )
  }

  return (
    <div>
      <h3 className="font-jakarta text-base font-semibold uppercase text-gray-400 dark:text-[#black]">
        {name}
      </h3>
      <div className="flex flex-col gap-3">
        {links.map(({ name, href, isAccordion, content }) => (
          <Link
            href={href}
            className="text-base text-gray-700 hover:text-primary hover:no-underline dark:text-[#f9f9f9]"
            onClick={() => (isAccordion ? toggleAccordion(href) : null)}
          >
            {name}
            {isAccordion && activeAccordion === href && (
              <ul style={{ paddingLeft: '1rem', listStyle: 'unset' }}>
                {content.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-base text-gray-700 hover:text-primary hover:no-underline dark:text-[#f9f9f9]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#F4F7FF] dark:bg-[#191919]">
      <div className="mx-auto flex w-full max-w-[1080px] flex-col px-6 py-12">
        {/* <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"> */}
        {/*  <ThemedImage */}
        {/*    alt="Dyte" */}
        {/*    className="h-9 w-fit lg:h-12" */}
        {/*    sources={{ */}
        {/*      light: '/logo/dyte.svg', */}
        {/*      dark: '/logo/dyte_dark_logo_b.svg', */}
        {/*    }} */}
        {/*  /> */}

        {/*  /!* <Safety className="hidden lg:flex" /> *!/ */}
        {/*  <BrowserOnly> */}
        {/*    {() => { */}
        {/*      return <Status className="lg:hidden" /> */}
        {/*    }} */}
        {/*  </BrowserOnly> */}
        {/* </div> */}

        <div className="grid grid-cols-2 gap-6 gap-y-12 md:justify-between lg:flex lg:flex-wrap">
          <Links name="产品" links={products} />
          <Links name="开发人员" links={developers} />
          <Links name="使用案例" links={usecases} />
          <Links name="组织" links={company} />
          <Links name="比较" links={comparisons} />
        </div>

        <hr className="my-12 !bg-gray-300 dark:!bg-[#999]" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
          <BrowserOnly>
            {() => {
              return <Status className="hidden lg:flex" />
            }}
          </BrowserOnly>
          {/* <Safety className="flex w-full max-w-full lg:hidden" /> */}

          <div className="flex flex-wrap gap-2 text-sm text-gray-500">
            <Link
              href="https://dyte.io/privacy-policy"
              className="text-inherit hover:text-black hover:underline dark:text-[#999] dark:hover:text-[#2160fd]"
            >
              隐私策略
            </Link>
            &bull;
            <Link
              href="https://dyte.io/terms-of-service"
              className="text-inherit hover:text-black hover:underline dark:text-[#999] dark:hover:text-[#2160fd]"
            >
              服务条款
            </Link>
            &bull;
            <Link
              href="https://dyte.io/website-terms-of-use"
              className="text-inherit hover:text-black hover:underline dark:text-[#999] dark:hover:text-[#2160fd]"
            >
              网站使用条款
            </Link>
            &bull;
            <span className="text-inherit dark:text-[#999]">
              &copy;
              {' '}
              {new Date().getFullYear()}
              {' '}
              Plus one Inc.
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/dyte-io"
              aria-label="Dyte's GitHub Organization"
            >
              <Github className="size-7 text-zinc-400 hover:text-primary" />
            </Link>
            <Link
              href="https://linkedin.com/company/dyteio"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-7 text-zinc-400 hover:text-primary" />
            </Link>
            <Link href="https://twitter.com/dyte_io" aria-label="Twitter">
              {/* <XIcon className="size-7 text-zinc-400 hover:text-primary" /> */}
            </Link>
            <Link
              href="https://youtube.com/company/dyteio"
              aria-label="Dyte YouTube Channel"
            >
              <Youtube className="size-7 text-zinc-400 hover:text-primary" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
