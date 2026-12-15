import { getEnv } from "@lib/cf"

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  if (!UUID_PATTERN.test(id)) {
    return new Response("Identifiant non valide", { status: 400 })
  }

  const env = await getEnv()
  const row = await env.DB.prepare("SELECT r2_key FROM images WHERE id = ?")
    .bind(id)
    .first<{ r2_key: string }>()

  if (!row) {
    return new Response("Image introuvable", { status: 404 })
  }

  const object = await env.IMAGE_BUCKET.get(row.r2_key)

  if (!object) {
    return new Response("Image introuvable", { status: 404 })
  }

  return new Response(object.body, {
    headers: {
      "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
      ETag: object.httpEtag,
      "X-Content-Type-Options": "nosniff",
    },
  })
}
