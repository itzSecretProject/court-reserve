import clsx from 'clsx'
import styles from './Button.module.css'

export default function Button({
  as: Component = 'a',
  variant = 'dark',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <Component className={clsx(styles.button, styles[variant], styles[size], className)} {...props}>
      {children}
    </Component>
  )
}
