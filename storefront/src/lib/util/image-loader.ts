export function getImageUrl(src: string) {
  const publicBackendUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL

  if (publicBackendUrl) {
    const backendOrigin = new URL(publicBackendUrl).origin

    if (src.startsWith(`${backendOrigin}/static/`)) {
      return `/api/media?url=${encodeURIComponent(src)}`
    }
  }

  return src
}

export default function imageLoader({ src }: { src: string; width: number }) {
  return getImageUrl(src)
}
