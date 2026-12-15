import { Metadata } from "next"
import Image from "next/image"

import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import MapPin from "@modules/common/icons/map-pin"
import CategoryGrid from "@modules/home/components/category-grid"
import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"

export const metadata: Metadata = {
  title: "Bilal Shop | Épicerie fraîche et produits du quotidien à Tanger",
  description:
    "Commandez vos fruits, légumes et produits d’épicerie chez Bilal Shop. Livraison à Tanger, paiement à la livraison et retrait gratuit.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  if (process.env.STOREFRONT_INFRASTRUCTURE_ONLY === "true") {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#fffdf9] px-6 py-16">
        <div className="w-full max-w-2xl rounded-[2rem] border border-[#e9e0d8] bg-white p-8 text-center shadow-sm small:p-12">
          <Image
            src="/images/logo-bilal-shop.png"
            alt="Bilal Shop"
            width={76}
            height={94}
            className="mx-auto h-20 w-auto"
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#b6202e]">
            Cloudflare Workers
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#292321]">
            Bilal Shop est prêt pour les tests.
          </h1>
          <p className="mx-auto mt-5 max-w-lg leading-7 text-[#6f625a]">
            D1, R2, Vectorize et Workers AI sont configurés. Le catalogue et le panier Medusa seront activés après la connexion du backend de production.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium text-[#6f625a]">
            <span className="rounded-full bg-[#f5f0eb] px-4 py-2">D1 · métadonnées</span>
            <span className="rounded-full bg-[#f5f0eb] px-4 py-2">R2 · images</span>
            <span className="rounded-full bg-[#f5f0eb] px-4 py-2">Vectorize · recherche</span>
          </div>
          <p className="mt-8 text-xs text-[#8c7b70]">Mode aperçu infrastructure actif</p>
        </div>
      </section>
    )
  }

  const params = await props.params
  const { countryCode } = params

  const [region, { collections }, productCategories] = await Promise.all([
    getRegion(countryCode),
    listCollections({ fields: "id, handle, title" }),
    listCategories(),
  ])

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <CategoryGrid categories={productCategories || []} />
      <div className="bg-white">
        <ul className="flex flex-col">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
      <section className="content-container py-16 small:py-24">
        <div className="grid overflow-hidden rounded-[2rem] bg-[#2f2824] text-white small:grid-cols-[1fr_0.85fr]">
          <div className="flex flex-col items-start justify-center p-8 xsmall:p-12 small:p-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#efb8a8]">
              Passez nous voir
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] xsmall:text-5xl">
              Votre magasin au cœur de Tanger.
            </h2>
            <p className="mt-5 max-w-lg leading-7 text-white/70">
              Retirez votre commande gratuitement ou venez découvrir notre
              sélection directement en magasin.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-[#b6202e] p-8 xsmall:p-12">
            <MapPin size="32" />
            <div>
              <p className="font-display text-2xl font-semibold">Bilal Shop Tanger</p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                RDC n° 10, Centre commercial MCSS<br />
                Rue Aicha Moussafer, Tanger
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
