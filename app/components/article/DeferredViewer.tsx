"use client"

import { useEffect, useRef, useState } from "react"

export default function DeferredViewer({
  src,
  title,
  openHref,
  caption,
  height = 600,
  allow = "fullscreen",
}: {
  src: string
  title: string
  openHref: string
  caption: string
  height?: number
  allow?: string
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const node = frameRef.current
    if (!node || shouldLoad) return

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: "400px 0px", threshold: 0 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldLoad])

  const frameHeight = `min(70vh, ${height}px)`

  return (
    <figure className="article-figure">
      <div
        ref={frameRef}
        className="relative overflow-hidden border border-[var(--color-line)] bg-[var(--color-canvas)]"
        style={{ minHeight: frameHeight }}
      >
        {shouldLoad ? (
          <iframe
            src={src}
            title={title}
            allow={allow}
            allowFullScreen
            onLoad={() => setReady(true)}
            style={{
              display: "block",
              width: "100%",
              height: frameHeight,
              border: 0,
            }}
          />
        ) : null}
        {ready ? null : (
          <div
            className="absolute inset-0 flex items-center justify-center bg-[var(--color-canvas)]"
            role="status"
          >
            <span className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)]">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-[var(--color-line)] border-t-[var(--color-muted)]"
              />
              Loading viewer
            </span>
          </div>
        )}
      </div>
      <figcaption className="article-caption">
        {caption}{" "}
        <a href={openHref} target="_blank" rel="noreferrer">
          Open this viewer in a separate window
        </a>.
      </figcaption>
    </figure>
  )
}
