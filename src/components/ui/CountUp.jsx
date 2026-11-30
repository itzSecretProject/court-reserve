import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { formatNumber } from '@/lib/format'

export default function CountUp({ to, separator = ',', suffix = '', duration = 1.8 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!inView) return

    const render = (value) => {
      ref.current.textContent = formatNumber(Math.round(value), separator) + suffix
    }

    if (reduceMotion) {
      render(to)
      return
    }

    const controls = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: render })
    return () => controls.stop()
  }, [inView, reduceMotion, to, separator, suffix, duration])

  return (
    <span ref={ref} aria-label={formatNumber(to, separator) + suffix}>
      0{suffix}
    </span>
  )
}
