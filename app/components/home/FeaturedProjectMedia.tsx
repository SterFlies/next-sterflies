"use client"

import { useEffect, useRef } from "react"
import { featuredProjectVideo } from "@/app/config/site"

const SRC = featuredProjectVideo

export default function FeaturedProjectMedia() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.preload = "none"
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false

    const apply = () => {
      if (!visible) {
        video.pause()
        return
      }
      if (motion.matches) {
        video.preload = "metadata"
        video.pause()
        return
      }
      video.preload = "auto"
      video.play().catch(() => {})
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting)
        apply()
      },
      { rootMargin: "200px 0px" }
    )
    observer.observe(video)
    motion.addEventListener("change", apply)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", apply)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className="aspect-[16/10] w-full bg-[#111] object-cover object-[center_62%]"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Existing-conditions reality capture for the IAQ and mold documentation project"
    >
      <source src={SRC} type="video/mp4" />
    </video>
  )
}
