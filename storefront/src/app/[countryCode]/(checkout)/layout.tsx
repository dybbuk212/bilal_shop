import Image from "next/image"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative w-full bg-[#fffdf9] small:min-h-screen">
      <div className="border-b border-[#e9e0d8] bg-white">
        <nav className="content-container flex h-20 items-center justify-between">
          <LocalizedClientLink
            href="/cart"
            className="flex flex-1 items-center gap-x-2 text-sm font-semibold text-[#6f625a] hover:text-[#b6202e]"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="hidden small:block">Retour au panier</span>
            <span className="block small:hidden">Retour</span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="flex items-center gap-3"
            data-testid="store-link"
          >
            <Image
              src="/images/logo-bilal-shop.png"
              alt=""
              width={38}
              height={47}
              className="h-11 w-auto"
            />
            <span className="font-display text-xl font-bold text-[#a91e2b]">Bilal Shop</span>
          </LocalizedClientLink>
          <div className="flex-1 text-right text-xs font-medium text-[#8c7b70]">
            <span className="hidden xsmall:inline">Commande sécurisée</span>
          </div>
        </nav>
      </div>
      <div className="relative" data-testid="checkout-container">{children}</div>
      <div className="flex w-full items-center justify-center border-t border-[#e9e0d8] px-4 py-6 text-center text-xs text-[#8c7b70]">
        Paiement à la livraison · Retrait gratuit au magasin de Tanger
      </div>
    </div>
  )
}
