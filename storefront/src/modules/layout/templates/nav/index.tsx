import { Suspense } from "react"
import Image from "next/image"

import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky inset-x-0 top-0 z-50">
      <div className="bg-[#a91e2b] px-4 py-2 text-center text-[11px] font-semibold tracking-[0.06em] text-white xsmall:text-xs">
        <span>Livraison à Tanger et environs</span>
        <span className="mx-3 text-white/50">•</span>
        <span>Offerte dès 300 MAD</span>
        <span className="mx-3 hidden text-white/50 xsmall:inline">•</span>
        <span className="hidden xsmall:inline">Paiement à la livraison</span>
      </div>
      <header className="relative border-b border-[#e9e0d8] bg-white/95 backdrop-blur-xl">
        <nav className="content-container flex h-[76px] items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="small:hidden">
              <SideMenu
                regions={regions}
                locales={locales}
                currentLocale={currentLocale}
              />
            </div>
            <LocalizedClientLink
              href="/"
              className="flex items-center gap-3"
              data-testid="nav-store-link"
              aria-label="Bilal Shop, accueil"
            >
              <Image
                src="/images/logo-bilal-shop.png"
                alt=""
                width={42}
                height={52}
                className="h-[50px] w-auto"
                priority
              />
              <span className="hidden xsmall:block">
                <span className="block font-display text-xl font-bold leading-none tracking-[-0.03em] text-[#a91e2b]">
                  Bilal Shop
                </span>
                <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8c7b70]">
                  Épicerie · Tanger
                </span>
              </span>
            </LocalizedClientLink>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-[#5f5148] small:flex">
            <LocalizedClientLink href="/" className="transition hover:text-[#b6202e]">
              Accueil
            </LocalizedClientLink>
            <LocalizedClientLink href="/store" className="transition hover:text-[#b6202e]">
              Tous les produits
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/collections/indispensables"
              className="transition hover:text-[#b6202e]"
            >
              Les indispensables
            </LocalizedClientLink>
          </div>

          <div className="flex items-center gap-3 xsmall:gap-5">
            <LocalizedClientLink
              className="hidden text-sm font-medium text-[#5f5148] transition hover:text-[#b6202e] xsmall:block"
              href="/account"
              data-testid="nav-account-link"
            >
              Mon compte
            </LocalizedClientLink>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="rounded-full bg-[#b6202e] px-4 py-2.5 text-sm font-semibold text-white"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Panier (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
