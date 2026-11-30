import { useEffect, useState } from 'react'

export function useActiveSection(ids, offset = 0.5) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const update = () => {
      const { innerHeight, scrollY } = window
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4

      if (atBottom) {
        setActive(ids[ids.length - 1])
        return
      }

      const current = ids.findLast((id) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= innerHeight * offset
      })

      setActive(current ?? ids[0])
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids, offset])

  return active
}
