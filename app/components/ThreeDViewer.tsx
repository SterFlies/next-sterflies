'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

const ThreeDViewerCanvas = dynamic(() => import('./ThreeDViewerCanvas'), {
  ssr: false,
})

export default function ThreeDViewer({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0, background: '#111' }}>
      {active ? <ThreeDViewerCanvas src={src} /> : null}
    </div>
  )
}
