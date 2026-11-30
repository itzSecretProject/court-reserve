import { motion } from 'motion/react'
import { ease, viewportOnce } from '@/lib/motion'

export default function Reveal({ as = 'div', delay = 0, y = 32, children, ...props }) {
  const Component = motion[as]

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, delay, ease }}
      {...props}
    >
      {children}
    </Component>
  )
}
