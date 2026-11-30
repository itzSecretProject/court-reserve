import clsx from 'clsx'
import Reveal from '@/components/ui/Reveal'
import ScrollText from '@/components/ui/ScrollText'
import Tag from '@/components/ui/Tag'
import { aboutText } from '@/data/club'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={clsx('container', styles.about)}>
      <Reveal>
        <Tag>About Horizon</Tag>
      </Reveal>
      <ScrollText text={aboutText} className={styles.text} />
    </section>
  )
}
