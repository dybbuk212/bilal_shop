import { loadEnv, defineConfig } from "@medusajs/framework/utils"

loadEnv(process.env.NODE_ENV || "development", process.cwd())

const backendUrl = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"

const frameAncestors = (process.env.FRAME_ANCESTORS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)

const cookieSameSite = process.env.COOKIE_SAMESITE as
  | "lax"
  | "strict"
  | "none"
  | undefined

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
      ...(frameAncestors.length
        ? { securityHeaders: { frameAncestors } }
        : {}),
    },
    ...(cookieSameSite
      ? {
          cookieOptions: {
            sameSite: cookieSameSite,
            ...(cookieSameSite === "none" ? { secure: true } : {}),
          },
        }
      : {}),
  },
  admin: {
    backendUrl: "/",
    storefrontUrl: process.env.STOREFRONT_URL || "http://localhost:8000",
  },
  modules: [
    {
      resolve: "@medusajs/medusa/file",
      options: {
        providers: [
          {
            resolve: "@medusajs/medusa/file-local",
            id: "local",
            options: {
              backend_url: `${backendUrl}/static`,
            },
          },
        ],
      },
    },
  ],
})
