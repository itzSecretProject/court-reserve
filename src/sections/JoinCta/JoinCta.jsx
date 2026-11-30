import { motion } from 'motion/react'
import Button from '@/components/ui/Button'
import { ArrowUpRight } from '@/components/icons'
import skyImage from '@/assets/images/cta-sky.jpg'
import { ease, fadeUp, stagger, viewportOnce } from '@/lib/motion'
import styles from './JoinCta.module.css'

export default function JoinCta() {
  return (
    <section className="container">
      <motion.div
        className={styles.cta}
        style={{ backgroundImage: `url(${skyImage})` }}
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1, ease }}
      >
        <motion.div
          className={styles.content}
          variants={stagger(0.12, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.h2 className={styles.title} variants={fadeUp}>
            Your next match <br />
            starts here.
          </motion.h2>
          <motion.p className={styles.text} variants={fadeUp}>
            Your first session is on us. Bring a racket, or borrow one of ours.
          </motion.p>
          <motion.div className={styles.actions} variants={fadeUp}>
            <Button href="#contact" size="lg">
              Book a free session <ArrowUpRight />
            </Button>
            <Button href="#services" variant="glass" size="lg">
              Explore memberships
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
