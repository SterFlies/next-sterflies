import { Suspense } from "react"
import { pageMetadata } from "@/app/config/site"
import { getFeaturedArticle } from "@/app/lib/articles"
import BlogArchive from "@/app/blog/BlogArchive"
import BlogListing from "@/app/blog/BlogListing"

const featuredArticle = getFeaturedArticle()

export const metadata = pageMetadata({
  title: "Forensic Mapping & Reality Capture Articles | SterFlies",
  description:
    "Technical articles on forensic mapping, reality capture, photogrammetry, thermal imaging, and site documentation for professional review.",
  path: "/blog",
  image: featuredArticle.heroImage
    ? {
        url: featuredArticle.heroImage,
        width: 1200,
        height: 630,
        alt: featuredArticle.heroAlt,
      }
    : undefined,
})

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogListing />}>
      <BlogArchive />
    </Suspense>
  )
}
