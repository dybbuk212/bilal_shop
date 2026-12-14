import { Heading } from "@medusajs/ui"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  return (
    <div className="min-h-[calc(100vh-64px)] py-10 small:py-16">
      <div className="content-container mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center gap-y-8">
        <div className="w-full rounded-[2rem] bg-[#edf4e8] p-8 text-center xsmall:p-10">
          <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#b6202e] text-2xl text-white">
            ✓
          </span>
          <Heading
            level="h1"
            className="flex flex-col gap-y-2 font-display text-3xl font-semibold text-[#292321] xsmall:text-4xl"
          >
            <span>Merci pour votre commande !</span>
          </Heading>
          <p className="mt-4 text-sm leading-6 text-[#6f625a] xsmall:text-base">
            Votre commande a bien été enregistrée. Bilal Shop va maintenant la préparer.
          </p>
        </div>
        <div
          className="flex h-full w-full max-w-4xl flex-col gap-4 rounded-[2rem] border border-[#eee5dc] bg-white p-6 xsmall:p-10"
          data-testid="order-complete-container"
        >
          <OrderDetails order={order} />
          <Heading level="h2" className="mt-6 flex flex-row text-3xl-regular">
            Résumé
          </Heading>
          <Items order={order} />
          <CartTotals totals={order} />
          <ShippingDetails order={order} />
          <PaymentDetails order={order} />
          <Help />
        </div>
      </div>
    </div>
  )
}
