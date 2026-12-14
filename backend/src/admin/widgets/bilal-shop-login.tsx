import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { Heading, Text } from "@medusajs/ui"

import logo from "../assets/logo-bilal-shop.png"

const BilalShopLogin = () => {
  return (
    <div className="mb-6 flex flex-col items-center gap-y-3 text-center">
      <img
        src={logo}
        alt="Bilal Shop"
        width={72}
        height={88}
        className="h-[88px] w-auto"
      />
      <div>
        <Heading level="h2">Bilal Shop</Heading>
        <Text size="small" className="text-ui-fg-subtle">
          Espace de gestion de la boutique
        </Text>
      </div>
    </div>
  )
}

export const config = defineWidgetConfig({
  zone: "login.before",
})

export default BilalShopLogin
