import clsx from 'clsx'
import styles from './Tag.module.css'

export default function Tag({ className, children }) {
  return <span className={clsx(styles.tag, className)}>{children}</span>
}
