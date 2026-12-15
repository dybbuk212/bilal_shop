export function getImageUrl(src: string) {
  return src
}

export default function imageLoader({ src }: { src: string; width: number }) {
  return getImageUrl(src)
}
