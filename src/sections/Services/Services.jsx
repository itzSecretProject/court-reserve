import { useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { PlusIcon } from '@/components/icons'
import { services } from '@/data/services'
import { ease } from '@/lib/motion'
import styles from './Services.module.css'

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeService = services[activeIndex]

  return (
    <section id="services" className={clsx('container', styles.section)}>
      <SectionHeading
        tag="Services"
        title={
          <>
            Everything you need <span>to play your best game.</span>
          </>
        }
      />

      <div className={styles.layout}>
        <Reveal as="ul" className={styles.list}>
          {services.map((service, index) => {
            const isActive = index === activeIndex

            return (
              <li key={service.title} className={clsx(styles.item, isActive && styles.active)}>
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.name}>{service.title}</span>
                  <span className={styles.plus}>
                    <PlusIcon />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      className={styles.panel}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                    >
                      <p>{service.description}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </Reveal>

        <Reveal className={styles.media} delay={0.1}>
          <AnimatePresence initial={false}>
            <motion.img
              key={activeService.image}
              src={activeService.image}
              alt={activeService.title}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease }}
            />
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeService.badge}
              className={styles.badge}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
            >
              {activeService.badge}
            </motion.span>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
