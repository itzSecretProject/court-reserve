import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Button from '@/components/ui/Button'
import { ArrowUpRight } from '@/components/icons'
import heroImage from '@/assets/images/hero.jpg'
import { heroAvatars } from '@/data/club'
import { socialLinks } from '@/data/navigation'
import { ease, fadeUp, stagger } from '@/lib/motion'
import styles from './Hero.module.css'

const reveal = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease } },
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section id="top" ref={ref} className="container">
      <motion.div
        className={styles.hero}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease }}
      >
        <motion.div className={styles.backdrop} style={{ y: imageY }}>
          <motion.div
            className={styles.image}
            role="img"
            aria-label="Tennis player serving on an outdoor court"
            style={{ backgroundImage: `url(${heroImage})` }}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease }}
          />
        </motion.div>
        <div className={styles.shade} />

        <motion.div
          className={styles.content}
          style={{ y: contentY, opacity: contentOpacity }}
          variants={stagger(0.12, 0.35)}
          initial="hidden"
          animate="show"
        >
          <motion.h1 className={styles.title} variants={reveal}>
            Unleash Your inner Champion Today. <br />
            All in One Place.
          </motion.h1>
          <motion.p className={styles.text} variants={reveal}>
            Join the ultimate tennis experience — where passion meets performance, <br />
            and every swing brings you closer to victory.
          </motion.p>
          <motion.div variants={reveal}>
            <Button href="#services" className={styles.button}>
              Start your own journey
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.pros}
          variants={stagger(0.08, 0.9)}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={fadeUp}>
            Train with real professionals <br />
            Get the real results.
          </motion.p>
          <motion.div className={styles.avatars} variants={fadeUp}>
            {heroAvatars.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.socials}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }}
        >
          {socialLinks.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label} <ArrowUpRight size={9} strokeWidth={1.4} />
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
