"use client"

import FastDelivery from "@modules/common/icons/fast-delivery"
import MapPin from "@modules/common/icons/map-pin"
import Refresh from "@modules/common/icons/refresh"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Détails du produit",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "Livraison et retrait",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full border-t border-[#e9e0d8]">
      <Accordion type="multiple">
        {tabs.map((tab) => (
          <Accordion.Item
            key={tab.label}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  return (
    <div className="py-6 text-sm leading-6 text-[#6f625a]">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
        <div>
          <dt className="font-semibold text-[#332a25]">Conditionnement</dt>
          <dd className="mt-1">{product.subtitle || "Voir les options"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#332a25]">Origine</dt>
          <dd className="mt-1">{product.origin_country || "Non précisée"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#332a25]">Catégorie</dt>
          <dd className="mt-1">{product.categories?.[0]?.name || "Épicerie"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#332a25]">Poids</dt>
          <dd className="mt-1">{product.weight ? `${product.weight} g` : "Selon le format"}</dd>
        </div>
      </dl>
    </div>
  )
}

const ShippingInfoTab = () => {
  return (
    <div className="grid gap-6 py-6 text-sm leading-6 text-[#6f625a]">
      <div className="flex items-start gap-3">
        <span className="mt-1 text-[#b6202e]"><FastDelivery /></span>
        <div>
          <h3 className="font-semibold text-[#332a25]">Livraison à Tanger</h3>
          <p className="mt-1">
            Livraison à 15 MAD, offerte dès 300 MAD d’achat. Le créneau est
            confirmé avec vous après la commande.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <span className="mt-1 text-[#b6202e]"><MapPin /></span>
        <div>
          <h3 className="font-semibold text-[#332a25]">Retrait gratuit</h3>
          <p className="mt-1">
            Récupérez votre commande au Centre commercial MCSS, rue Aicha
            Moussafer à Tanger.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <span className="mt-1 text-[#b6202e]"><Refresh /></span>
        <div>
          <h3 className="font-semibold text-[#332a25]">Une question ?</h3>
          <p className="mt-1">
            Pour les produits frais ou toute demande concernant votre commande,
            notre équipe vous accueille au magasin.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs
