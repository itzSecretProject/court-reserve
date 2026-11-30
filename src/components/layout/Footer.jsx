import { useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import Reveal from '@/components/ui/Reveal'
import { ArrowUpRight } from '@/components/icons'
import { contact } from '@/data/club'
import { footerColumns, socialLinks } from '@/data/navigation'
import { ease } from '@/lib/motion'
import styles from './Footer.module.css'

function Newsletter() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <form className={styles.newsletter} onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="visually-hidden">
        Email address
      </label>
      <AnimatePresence mode="wait" initial={false}>
        {subscribed ? (
          <motion.p
            key="done"
            className={styles.thanks}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            Thanks! See you on court.
          </motion.p>
        ) : (
          <motion.div key="form" className={styles.field} exit={{ opacity: 0, y: -8 }}>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Your email for club news"
            />
            <button type="submit" aria-label="Subscribe">
              <ArrowUpRight size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contact" className={clsx('container', styles.footer)}>
      <Reveal className={styles.top}>
        <div className={styles.brand}>
          <a href="#top" className={styles.logo}>
            Court Reserve
          </a>
          <p className={styles.tagline}>
            A tennis club for players of every level. Courts, coaching and community since 2021.
          </p>
          <Newsletter />
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} className={styles.column} aria-label={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className={styles.column}>
          <h3>Contact</h3>
          <ul>
            <li>{contact.address}</li>
            <li>
              <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>{contact.phone}</a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>{contact.hours}</li>
          </ul>
        </address>
      </Reveal>

      <motion.p
        className={styles.wordmark}
        aria-hidden="true"
        initial={{ opacity: 0, y: '30%' }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease }}
      >
        Court Reserve
      </motion.p>

      <div className={styles.bottom}>
        <p>© {year} Court Reserve. All rights reserved.</p>
        <div className={styles.socials}>
          {socialLinks.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label} <ArrowUpRight size={9} strokeWidth={1.4} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
