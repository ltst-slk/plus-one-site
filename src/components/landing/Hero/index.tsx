import { type Variants, motion } from 'framer-motion'
import Translate from '@docusaurus/Translate'
import { MovingButton } from '../../magicui/moving-border'
import styles from './styles.module.css'

const variants: Variants = {
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 100,
      duration: 0.3,
      delay: i * 0.3,
    },
  }),
  hidden: { opacity: 0, y: 30 },
}

function Name() {
  return (
    <motion.div
      className={styles.hero_title}
      custom={1}
      initial="hidden"
      animate="visible"
      variants={variants}
    >
      <Translate id="homepage.hero.name">Plus One</Translate>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <motion.div className={styles.hero}>
      {/* 上半部分：文字 */}
      <div className={styles.intro}>
        <Name />
        <motion.p custom={2} initial="hidden" animate="visible" variants={variants}>
          <div className={styles.hero_text}>
            基于 React + Semi Design + JDK 21 + SpringBoot + PGSQL + Redis 的简洁脚手架
          </div>
        </motion.p>

        <motion.div
          className="mx-auto mt-4 flex max-w-fit gap-2"
          custom={4}
          initial="hidden"
          animate="visible"
          variants={variants}
        >
          <MovingButton
            borderRadius="1.25rem"
            className="relative z-10 flex items-center rounded-2xl border-neutral-200 bg-background px-5 py-3 text-center text-base font-semibold dark:border-neutral-800"
          >
            <a href="/docs/deploy-guides" className="font-semibold">
              <Translate id="hompage.hero.introduce">快速开始</Translate>
            </a>
          </MovingButton>
        </motion.div>
      </div>

      {/* 下半部分：图片 */}
      <div className={styles.heroImageContainer}>
        <img
          src="/img/p1_b.jpg"
          alt="登录界面预览"
          loading="lazy"
          className={styles.heroImage}
        />
      </div>
    </motion.div>
  )
}
