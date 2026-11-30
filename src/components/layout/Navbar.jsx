import { useState } from 'react'
import clsx from 'clsx'
import { motion } from 'motion/react'
import Button from '@/components/ui/Button'
import { ArrowUpRight } from '@/components/icons'
import { navLinks } from '@/data/navigation'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useScrolled'
import { ease } from '@/lib/motion'
import styles from './Navbar.module.css'

const sectionIds = navLinks.map((link) => link.id)

export default function Navbar() {
  const active = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled()

  return (
    <motion.header
      className={clsx(styles.header, scrolled && styles.scrolled)}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
    >
      <div className={clsx('container', styles.inner)}>
        <a href="#top" className={styles.logo}>
          Court Reserve
        </a>

        <nav className={clsx(styles.links, menuOpen && styles.open)} aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={styles.link}
              aria-current={active === link.id ? 'true' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className={styles.pill}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className={styles.label}>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button href="#services" className={styles.cta}>
            Book now <ArrowUpRight />
          </Button>
          <button
            type="button"
            className={clsx(styles.burger, menuOpen && styles.burgerOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
