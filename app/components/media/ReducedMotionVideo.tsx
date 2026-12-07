"use client"

import { useEffect, useRef } from "react"

export default function ReducedMotionVideo({
  src,
  poster,
  label,
  width,
  height,
  controls = false,
  threshold = 0.25,
}: {
  src: string
  poster?: string
  label: string
  width: number
  height: number
  controls?: boolean
  threshold?: number
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let started = false
    let pausedByUser = false
    let suppressPause = false

    const apply = () => {
      if (!visible) {
        if (!video.paused) {
          suppressPause = true
          video.pause()
        }
        return
      }
      if (motion.matches || pausedByUser) return
      video.play().catch(() => {})
    }

    const onPlay = () => {
      started = true
      pausedByUser = false
    }

    const onPause = () => {
      if (suppressPause) {
        suppressPause = false
        return
      }
      if (!started) return
      pausedByUser = true
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = controls ? entry.intersectionRatio >= threshold : entry.isIntersecting
        apply()
      },
      { threshold }
    )

    video.addEventListener("play", onPlay)
    video.addEventListener("pause", onPause)
    observer.observe(video)
    apply()
    motion.addEventListener("change", apply)
    return () => {
      observer.disconnect()
      video.removeEventListener("play", onPlay)
      video.removeEventListener("pause", onPause)
      motion.removeEventListener("change", apply)
    }
  }, [controls, threshold])

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      width={width}
      height={height}
      autoPlay
      muted
      loop
      playsInline
      controls={controls}
      preload="metadata"
      className="h-auto w-full bg-[var(--color-surface)]"
      aria-label={label}
    />
  )
}
