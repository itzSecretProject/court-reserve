import Tag from './Tag'
import Reveal from './Reveal'
import styles from './SectionHeading.module.css'

export default function SectionHeading({ tag, title, action }) {
  return (
    <header className={styles.heading}>
      <Reveal>
        <Tag>{tag}</Tag>
      </Reveal>
      <div className={styles.body}>
        <Reveal as="h2" className={styles.title} delay={0.08}>
          {title}
        </Reveal>
        {action && (
          <Reveal className={styles.action} delay={0.16}>
            {action}
          </Reveal>
        )}
      </div>
    </header>
  )
}
