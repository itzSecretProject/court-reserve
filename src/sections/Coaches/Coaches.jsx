import clsx from 'clsx'
import { motion } from 'motion/react'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowUpRight } from '@/components/icons'
import { coaches } from '@/data/coaches'
import { fadeUp, stagger, viewportOnce } from '@/lib/motion'
import styles from './Coaches.module.css'

export default function Coaches() {
  return (
    <section id="coaches" className={clsx('container', styles.section)}>
      <SectionHeading
        tag="Our Coaches"
        title={
          <>
            Learn from people <span>who have played at the highest level.</span>
          </>
        }
        action={
          <Button href="#contact" variant="outline">
            View all coaches <ArrowUpRight />
          </Button>
        }
      />

      <motion.ul
        className={styles.grid}
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {coaches.map((coach) => (
          <motion.li key={coach.name} className={styles.card} variants={fadeUp}>
            <img src={coach.image} alt={coach.name} loading="lazy" />
            <div className={styles.info}>
              <div className={styles.row}>
                <div>
                  <h3 className={styles.name}>{coach.name}</h3>
                  <p className={styles.role}>{coach.role}</p>
                </div>
                <span className={styles.experience}>{coach.experience}</span>
              </div>
              <a href="#contact" className={styles.book}>
                Book a session <ArrowUpRight size={10} />
              </a>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
