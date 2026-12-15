import EmbeddedPostgres from "embedded-postgres"
import { existsSync, realpathSync } from "node:fs"
import { dirname, join, resolve, sep } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const envFile = join(here, ".env")

if (existsSync(envFile)) {
  process.loadEnvFile(envFile)
}

const safeRootDir = realpathSync(here)
let dataDir = resolve(safeRootDir, process.env.PGDATA_DIR || "data")
if (dataDir !== safeRootDir && !dataDir.startsWith(safeRootDir + sep)) {
  throw new Error("PGDATA_DIR doit se trouver dans le dossier database.")
}
if (existsSync(dataDir)) {
  dataDir = realpathSync(dataDir)
  if (dataDir !== safeRootDir && !dataDir.startsWith(safeRootDir + sep)) {
    throw new Error("PGDATA_DIR doit se trouver dans le dossier database.")
  }
}
const port = Number(process.env.PGPORT || 5432)
const user = process.env.PGUSER || "bilalshop"
const password = process.env.PGPASSWORD

if (!password || password.length < 16) {
  throw new Error("Définissez PGPASSWORD avec au moins 16 caractères.")
}
const database = process.env.PGDATABASE || "bilal_shop"

const postgres = new EmbeddedPostgres({
  databaseDir: dataDir,
  user,
  password,
  port,
  persistent: true,
  initdbFlags: ["--encoding=UTF8", "--locale=C.UTF-8"],
  onLog: (message) => process.stdout.write(`${message}`.trimEnd() + "\n"),
  onError: (message) => process.stderr.write(`${message}`.trimEnd() + "\n"),
})

const isFirstRun = !existsSync(join(dataDir, "PG_VERSION"))

if (isFirstRun) {
  console.log(`Initialisation de PostgreSQL dans ${dataDir}`)
  await postgres.initialise()
}

await postgres.start()

if (isFirstRun) {
  await postgres.createDatabase(database)
  console.log(`Base de données "${database}" créée`)
}

console.log(`PostgreSQL prêt sur localhost:${port}/${database} avec l’utilisateur ${user}`)

const stop = async () => {
  await postgres.stop()
  process.exit(0)
}

process.on("SIGINT", stop)
process.on("SIGTERM", stop)
