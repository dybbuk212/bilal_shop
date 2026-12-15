import { getEnv } from "@lib/cf"

type ImageRecord = {
  id: string
  title: string
  description: string | null
  category: string | null
  r2_key: string
}

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim()

  if (!query) {
    return Response.json({ results: [] })
  }

  if (query.length > 120) {
    return Response.json({ error: "Recherche limitée à 120 caractères" }, { status: 400 })
  }

  try {
    const env = await getEnv()
    const embedding = await env.AI.run("@cf/baai/bge-base-en-v1.5", { text: [query] })
    const vector = "data" in embedding ? embedding.data?.[0] : undefined

    if (!vector?.length) {
      return Response.json({ error: "Impossible de générer l’embedding" }, { status: 502 })
    }

    const matches = await env.VECTORIZE.query(vector, {
      topK: 10,
      returnMetadata: "all",
    })

    if (matches.matches.length === 0) {
      return Response.json({ results: [] })
    }

    const ids = matches.matches.map((match) => match.id)
    const placeholders = ids.map(() => "?").join(",")
    const { results } = await env.DB.prepare(
      `SELECT id, title, description, category, r2_key FROM images WHERE id IN (${placeholders})`
    ).bind(...ids).all<ImageRecord>()
    const imagesById = new Map(results.map((image) => [image.id, image]))
    const orderedResults = matches.matches.flatMap((match) => {
      const image = imagesById.get(match.id)
      return image ? [{ ...image, url: `/api/images/${image.id}`, score: match.score }] : []
    })

    return Response.json({ results: orderedResults })
  } catch (error) {
    console.error("Échec de la recherche d’images", error)
    return Response.json({ error: "Recherche temporairement indisponible" }, { status: 502 })
  }
}
