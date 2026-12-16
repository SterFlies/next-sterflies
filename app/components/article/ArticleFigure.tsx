import Image from "next/image"
import ReducedMotionVideo from "@/app/components/media/ReducedMotionVideo"

export default function ArticleFigure({
  src,
  alt,
  caption,
  credit,
  priority = false,
  video = false,
  loop = false,
  controls = false,
  playThreshold,
  poster,
  width = 1400,
  height = 900,
}: {
  src: string
  alt: string
  caption?: React.ReactNode
  credit?: string
  priority?: boolean
  video?: boolean
  loop?: boolean
  controls?: boolean
  playThreshold?: number
  poster?: string
  width?: number
  height?: number
}) {
  return (
    <figure className="article-figure">
      {video && loop ? (
        <ReducedMotionVideo
          src={src}
          poster={poster}
          label={alt}
          width={width}
          height={height}
          controls={controls}
          threshold={playThreshold}
        />
      ) : video ? (
        <video
          src={src}
          controls
          preload="metadata"
          playsInline
          poster={poster}
          width={poster ? width : undefined}
          height={poster ? height : undefined}
          className="h-auto w-full bg-[var(--color-surface)]"
          aria-label={alt}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(min-width: 1024px) 896px, 100vw"
          className="h-auto w-full object-cover"
        />
      )}
      {caption || credit ? (
        <figcaption className="article-caption">
          {caption}
          {credit ? (
            <span className="mt-1 block text-sm">
              Source: {credit}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  )
}

export function ArticleFigureRow({ children }: { children: React.ReactNode }) {
  return <div className="article-figure-row">{children}</div>
}
