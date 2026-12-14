import { Metadata } from "next"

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
