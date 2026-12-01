/**
 * Static-export image loader.
 * Cloudinary URLs get format and quality negotiation plus a width cap.
 * Local files are returned unchanged; optimized derivatives are referenced directly.
 */

function isTransform(segment) {
  if (segment.includes(",")) return true
  return /^(f|q|c|w|h|g|b|e|dpr|fl|ar|a|t|l|o|x|y|z|so|pg|vc|ac|bo|d|if|fn|du)_/.test(segment)
}

export function canonicalCloudinaryUrl(src) {
  const marker = "/image/upload/"
  const index = src.indexOf(marker)
  if (index === -1) return src
  const prefix = src.slice(0, index + marker.length)
  const parts = src.slice(index + marker.length).split("/")
  while (parts.length > 1 && isTransform(parts[0])) parts.shift()
  return prefix + parts.join("/")
}

export default function cloudinaryLoader({ src, width }) {
  if (!src || !src.includes("res.cloudinary.com") || !src.includes("/image/upload/")) {
    return src
  }
  if (/\.(gif|mp4|webm)(\?|$)/i.test(src)) return src
  const requested = Math.max(16, Math.round(Number(width) || 1200))
  return canonicalCloudinaryUrl(src).replace(
    "/image/upload/",
    `/image/upload/f_auto,q_auto,c_limit,w_${requested}/`
  )
}
