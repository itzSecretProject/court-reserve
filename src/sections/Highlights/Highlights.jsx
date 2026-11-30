import { useState } from 'react'
import clsx from 'clsx'
import { motion } from 'motion/react'
import { CourtIcon } from '@/components/icons'
import lessonsImage from '@/assets/images/lessons.jpg'
import { coachLevels } from '@/data/club'
import { fadeUp, stagger, viewportOnce } from '@/lib/motion'
import styles from './Highlights.module.css'

const dot = {
  hidden: { opacity: 0, scale: 0 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 18 } },
}

export default function Highlights() {
  const [gameMode, setGameMode] = useState(true)

  return (
    <motion.section
      className={clsx('container', styles.grid)}
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <motion.article
        variants={fadeUp}
        className={clsx(styles.card, styles.dark, gameMode && styles.lit)}
      >
        <span className={styles.icon}>
          <CourtIcon />
        </span>
        <p className={styles.statement}>
          Professional hard courts <br />
          <span className={styles.muted}>
            with tournament - grade <br />
            lighting &amp; climate control — <br />
            play in
          </span>{' '}
          perfect conditions, <br />
          in any season.
        </p>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={gameMode}
            onChange={(event) => setGameMode(event.target.checked)}
          />
          <span className={styles.track}>
            <span className={styles.knob} />
          </span>
          <span className={styles.toggleLabel}>Game Mode</span>
        </label>
      </motion.article>

      <motion.article variants={fadeUp} className={clsx(styles.card, styles.photo)}>
        <img src={lessonsImage} alt="Player training on an outdoor court" />
        <span className={styles.glassPill}>Private &amp; Group Lessons</span>
      </motion.article>

      <motion.article variants={fadeUp} className={clsx(styles.card, styles.light)}>
        <div className={styles.count}>100+</div>
        <h3 className={styles.countTitle}>Pro Coaches</h3>
        <p className={styles.countText}>
          Certified professionals ready to boost your <br />
          game from first serve to tournament level
        </p>

        <ul className={styles.levels}>
          {coachLevels.map((level) => (
            <li key={level.label}>
              <span>{level.label}</span>
              <motion.span
                className={styles.dots}
                variants={stagger(0.035, 0.45)}
                aria-hidden="true"
              >
                {Array.from({ length: level.dots }, (_, i) => (
                  <motion.i key={i} variants={dot} />
                ))}
              </motion.span>
              <span>{level.value}</span>
            </li>
          ))}
        </ul>
      </motion.article>
    </motion.section>
  )
}
