"use client"

import { useState } from "react"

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
  const [loaded, setLoaded] = useState(false)

  return (
    <figure className="article-figure">
      <div className="overflow-hidden border border-[var(--color-line)] bg-[var(--color-canvas)]">
        {loaded ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            allow={allow}
            allowFullScreen
            style={{
              display: "block",
              width: "100%",
              height: `min(70vh, ${height}px)`,
              border: 0,
            }}
          />
        ) : (
          <div className="flex flex-col items-start gap-4 px-5 py-8 sm:px-7">
            <p className="max-w-[40rem] text-sm leading-relaxed text-[var(--color-muted)]">{title}</p>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex min-h-11 items-center border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2 text-sm font-medium text-white"
            >
              Load interactive viewer
            </button>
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
