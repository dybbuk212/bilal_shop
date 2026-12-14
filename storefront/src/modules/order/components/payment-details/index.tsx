import { Container, Heading, Text } from "@medusajs/ui"

import { isManual, isStripeLike, paymentInfoMap } from "@lib/constants"
import Divider from "@modules/common/components/divider"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type PaymentDetailsProps = {
  order: HttpTypes.StoreOrder
}

const PaymentDetails = ({ order }: PaymentDetailsProps) => {
  const payment = order.payment_collections?.[0].payments?.[0]

  if (!payment) {
    return null
  }

  const paymentInfo = paymentInfoMap[payment.provider_id]
  const amount = convertToLocale({
    amount: payment.amount,
    currency_code: order.currency_code,
  })

  return (
    <div>
      <Heading level="h2" className="my-6 flex flex-row text-3xl-regular">
        Paiement
      </Heading>
      <div className="flex items-start gap-x-1">
        <div className="flex w-1/2 flex-col xsmall:w-1/3">
          <Text className="txt-medium-plus mb-1 text-ui-fg-base">Mode de paiement</Text>
          <Text className="txt-medium text-ui-fg-subtle" data-testid="payment-method">
            {paymentInfo?.title || payment.provider_id}
          </Text>
        </div>
        <div className="flex w-1/2 flex-col xsmall:w-2/3">
          <Text className="txt-medium-plus mb-1 text-ui-fg-base">Détails du paiement</Text>
          <div className="txt-medium flex items-center gap-2 text-ui-fg-subtle">
            <Container className="flex h-7 w-fit items-center bg-ui-button-neutral-hover p-2">
              {paymentInfo?.icon}
            </Container>
            <Text data-testid="payment-amount">
              {isManual(payment.provider_id)
                ? `${amount} à régler à la réception`
                : isStripeLike(payment.provider_id) && payment.data?.card_last4
                ? `**** **** **** ${payment.data.card_last4}`
                : `${amount} payé le ${new Date(
                    payment.created_at ?? ""
                  ).toLocaleString("fr-MA")}`}
            </Text>
          </div>
        </div>
      </div>
      <Divider className="mt-8" />
    </div>
  )
}

export default PaymentDetails
