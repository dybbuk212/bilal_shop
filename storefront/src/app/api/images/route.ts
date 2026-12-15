import { getEnv } from "@lib/cf"

const MAX_FILE_SIZE = 5 * 1024 * 1024

type ImageFormat = {
  contentType: string
  extension: string
}

function detectImageFormat(bytes: Uint8Array): ImageFormat | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { contentType: "image/jpeg", extension: "jpg" }
  }

  const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
  if (bytes.length >= 8 && pngSignature.every((value, index) => bytes[index] === value)) {
    return { contentType: "image/png", extension: "png" }
  }

  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { contentType: "image/webp", extension: "webp" }
  }

  return null
}

function cleanText(value: FormDataEntryValue | null, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

export async function POST(request: Request) {
  const env = await getEnv()
  const expectedToken = env.IMAGES_UPLOAD_TOKEN

  if (!expectedToken) {
    return Response.json({ error: "Upload non configuré" }, { status: 503 })
  }

  if (request.headers.get("authorization") !== `Bearer ${expectedToken}`) {
    return Response.json({ error: "Non autorisé" }, { status: 401 })
  }

  const form = await request.formData()
  const file = form.get("file")
  const title = cleanText(form.get("title"), 120)
  const description = cleanText(form.get("description"), 1000)
  const category = cleanText(form.get("category"), 80)

  if (!(file instanceof File) || !title) {
    return Response.json({ error: "file et title sont requis" }, { status: 400 })
  }

  if (file.size === 0 || file.size > MAX_FILE_SIZE) {
    return Response.json({ error: "Image vide ou supérieure à 5 Mo" }, { status: 400 })
  }

  const bytes = new Uint8Array(await file.arrayBuffer())
  const format = detectImageFormat(bytes)

  if (!format) {
    return Response.json({ error: "Formats acceptés : JPEG, PNG et WebP" }, { status: 415 })
  }

  const id = crypto.randomUUID()
  const r2Key = `images/${id}.${format.extension}`
  const text = [title, description, category].filter(Boolean).join(" — ")
  const embedding = await env.AI.run("@cf/baai/bge-base-en-v1.5", { text: [text] })
  const values = "data" in embedding ? embedding.data?.[0] : undefined

  if (!values?.length) {
    return Response.json({ error: "Impossible de générer l’embedding" }, { status: 502 })
  }

  await env.IMAGE_BUCKET.put(r2Key, bytes, {
    httpMetadata: { contentType: format.contentType },
  })

  try {
    await env.DB.prepare(
      `INSERT INTO images (id, title, description, category, r2_key) VALUES (?, ?, ?, ?, ?)`
    ).bind(id, title, description, category, r2Key).run()

    await env.VECTORIZE.upsert([
      { id, values, metadata: { r2Key, title, category } },
    ])
  } catch (error) {
    console.error("Échec de l’indexation de l’image", error)
    await Promise.allSettled([
      env.DB.prepare("DELETE FROM images WHERE id = ?").bind(id).run(),
      env.IMAGE_BUCKET.delete(r2Key),
    ])
    return Response.json({ error: "Impossible d’indexer l’image" }, { status: 502 })
  }

  return Response.json({ id, r2Key, url: `/api/images/${id}` }, { status: 201 })
}
