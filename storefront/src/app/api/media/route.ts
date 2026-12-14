import { NextRequest } from "next/server"

export const runtime = "nodejs"

export async function GET(request: NextRequest) {
  const source = request.nextUrl.searchParams.get("url")
  const publicBackendUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL

  if (!source || !publicBackendUrl) {
    return new Response("Image non valide", { status: 400 })
  }

  let sourceUrl: URL
  let publicBackend: URL

  try {
    sourceUrl = new URL(source)
    publicBackend = new URL(publicBackendUrl)
  } catch {
    return new Response("Image non valide", { status: 400 })
  }

  if (
    sourceUrl.origin !== publicBackend.origin ||
    !sourceUrl.pathname.startsWith("/static/")
  ) {
    return new Response("Source non autorisée", { status: 403 })
  }

  const internalBackendUrl = process.env.MEDUSA_BACKEND_URL || publicBackendUrl
  const internalUrl = new URL(
    `${sourceUrl.pathname}${sourceUrl.search}`,
    internalBackendUrl
  )
  const response = await fetch(internalUrl, { cache: "force-cache" })

  if (!response.ok || !response.body) {
    return new Response("Image introuvable", { status: response.status })
  }

  return new Response(response.body, {
    headers: {
      "Content-Type": response.headers.get("content-type") || "image/jpeg",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  })
}
