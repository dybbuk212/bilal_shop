import Image from "next/image"

import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import MapPin from "@modules/common/icons/map-pin"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const [{ collections }, productCategories] = await Promise.all([
    listCollections({ fields: "id, handle, title" }),
    listCategories(),
  ])

  return (
    <footer className="w-full bg-[#2f2824] text-white">
      <div className="content-container grid gap-12 py-14 small:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] small:py-20">
        <div>
          <LocalizedClientLink href="/" className="inline-flex items-center gap-4">
            <span className="flex h-[74px] w-[66px] items-center justify-center rounded-2xl bg-white">
              <Image
                src="/images/logo-bilal-shop.png"
                alt="Bilal Shop"
                width={48}
                height={59}
                className="h-[58px] w-auto"
              />
            </span>
            <span>
              <span className="block font-display text-2xl font-bold">Bilal Shop</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-white/50">
                Épicerie · Tanger
              </span>
            </span>
          </LocalizedClientLink>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
            Des produits du quotidien choisis avec soin, un service de proximité
            et la simplicité de commander depuis chez vous.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Nos rayons</h2>
          <ul className="mt-5 grid gap-3 text-sm text-white/60">
            {productCategories
              ?.filter((category) => !category.parent_category)
              .slice(0, 6)
              .map((category) => (
                <li key={category.id}>
                  <LocalizedClientLink
                    href={`/categories/${category.handle}`}
                    className="transition hover:text-white"
                  >
                    {category.name}
                  </LocalizedClientLink>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Votre boutique</h2>
          <ul className="mt-5 grid gap-3 text-sm text-white/60">
            <li>
              <LocalizedClientLink href="/store" className="transition hover:text-white">
                Tous les produits
              </LocalizedClientLink>
            </li>
            {collections?.slice(0, 2).map((collection) => (
              <li key={collection.id}>
                <LocalizedClientLink
                  href={`/collections/${collection.handle}`}
                  className="transition hover:text-white"
                >
                  {collection.title}
                </LocalizedClientLink>
              </li>
            ))}
            <li>
              <LocalizedClientLink href="/account" className="transition hover:text-white">
                Mon compte
              </LocalizedClientLink>
            </li>
            <li>
              <LocalizedClientLink href="/cart" className="transition hover:text-white">
                Mon panier
              </LocalizedClientLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Nous trouver</h2>
          <div className="mt-5 flex items-start gap-3 text-sm leading-6 text-white/60">
            <span className="mt-1 text-[#efb8a8]"><MapPin /></span>
            <p>
              RDC n° 10, Centre commercial MCSS<br />
              Rue Aicha Moussafer<br />
              Tanger, Maroc
            </p>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 p-4 text-xs leading-5 text-white/60">
            Livraison 15 MAD<br />
            Offerte dès 300 MAD · Retrait gratuit
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="content-container flex flex-col gap-3 py-6 text-xs text-white/45 xsmall:flex-row xsmall:items-center xsmall:justify-between">
          <p>© {new Date().getFullYear()} Bilal Shop. Tous droits réservés.</p>
          <p>Paiement à la livraison · Commande en ligne à Tanger</p>
        </div>
      </div>
    </footer>
  )
}
