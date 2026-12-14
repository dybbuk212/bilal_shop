import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const fulfillmentStatuses: Record<string, string> = {
  not_fulfilled: "Non expédiée",
  partially_fulfilled: "Partiellement expédiée",
  fulfilled: "Expédiée",
  partially_shipped: "Partiellement expédiée",
  shipped: "Expédiée",
  delivered: "Livrée",
  canceled: "Annulée",
}

const paymentStatuses: Record<string, string> = {
  not_paid: "À payer à la livraison",
  awaiting: "En attente",
  authorized: "Autorisé",
  partially_authorized: "Partiellement autorisé",
  captured: "Payé",
  partially_captured: "Partiellement payé",
  partially_refunded: "Partiellement remboursé",
  refunded: "Remboursé",
  canceled: "Annulé",
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const formatStatus = (status: string, translations: Record<string, string>) =>
    translations[status] || status.split("_").join(" ")

  return (
    <div className="text-sm leading-6 text-[#6f625a]">
      <Text>
        Les détails de confirmation ont été envoyés à{" "}
        <span className="font-semibold text-[#332a25]" data-testid="order-email">
          {order.email}
        </span>
        .
      </Text>
      <Text className="mt-2">
        Date de commande :{" "}
        <span data-testid="order-date">
          {new Date(order.created_at).toLocaleDateString("fr-MA", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </Text>
      <Text className="mt-2 font-semibold text-[#a91e2b]">
        Numéro de commande : <span data-testid="order-id">{order.display_id}</span>
      </Text>

      {showStatus && (
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <Text>
            Statut de la commande :{" "}
            <span className="text-[#6f625a]" data-testid="order-status">
              {formatStatus(order.fulfillment_status, fulfillmentStatuses)}
            </span>
          </Text>
          <Text>
            Statut du paiement :{" "}
            <span className="text-[#6f625a]" data-testid="order-payment-status">
              {formatStatus(order.payment_status, paymentStatuses)}
            </span>
          </Text>
        </div>
      )}
    </div>
  )
}

export default OrderDetails
