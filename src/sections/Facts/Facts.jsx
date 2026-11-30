import clsx from 'clsx'
import { motion } from 'motion/react'
import CountUp from '@/components/ui/CountUp'
import Reveal from '@/components/ui/Reveal'
import { facts } from '@/data/club'
import { fadeUp, stagger, viewportOnce } from '@/lib/motion'
import styles from './Facts.module.css'

export default function Facts() {
  return (
    <section className={clsx('container', styles.facts)}>
      <Reveal as="h2" className={styles.title}>
        A few more facts about us in numbers
      </Reveal>
      <motion.dl
        className={styles.grid}
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {facts.map((fact) => (
          <motion.div key={fact.label} variants={fadeUp}>
            <dt className={styles.value}>
              <CountUp to={fact.value} separator={fact.separator} suffix={fact.suffix} />
            </dt>
            <dd className={styles.label}>{fact.label}</dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  )
}
