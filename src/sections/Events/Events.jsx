import clsx from 'clsx'
import { motion } from 'motion/react'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowUpRight } from '@/components/icons'
import { events } from '@/data/events'
import { fadeUp, stagger, viewportOnce } from '@/lib/motion'
import styles from './Events.module.css'

export default function Events() {
  return (
    <section id="events" className={clsx('container', styles.section)}>
      <SectionHeading
        tag="Upcoming Events"
        title={
          <>
            Tournaments, leagues <span>and nights on court.</span>
          </>
        }
      />

      <motion.ul
        className={styles.list}
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {events.map((event) => (
          <motion.li key={event.title} className={styles.row} variants={fadeUp}>
            <time className={styles.date}>
              <span className={styles.day}>{event.day}</span>
              <span className={styles.month}>{event.month}</span>
            </time>
            <div className={styles.thumb}>
              <img src={event.image} alt="" loading="lazy" />
            </div>
            <div className={styles.main}>
              <h3 className={styles.title}>{event.title}</h3>
              <p className={styles.details}>{event.details}</p>
            </div>
            <span className={styles.level}>{event.level}</span>
            <span className={styles.spots}>{event.spots}</span>
            <Button href="#contact" variant="outline" size="sm">
              Register <ArrowUpRight size={10} />
            </Button>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
