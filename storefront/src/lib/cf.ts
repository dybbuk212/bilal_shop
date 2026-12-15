import { getCloudflareContext } from "@opennextjs/cloudflare"

export type BilalShopCloudflareEnv = CloudflareEnv & {
  IMAGES_UPLOAD_TOKEN?: string
}

export async function getEnv(): Promise<BilalShopCloudflareEnv> {
  const { env } = await getCloudflareContext({ async: true })
  return env as BilalShopCloudflareEnv
}
