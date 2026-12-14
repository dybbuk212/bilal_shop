import { Metadata } from "next"
import StaticPage from "@modules/common/components/static-page"

export const metadata: Metadata = {
  title: "Conditions d’utilisation | Bilal Shop",
  description: "Conditions d’utilisation et de vente de Bilal Shop à Tanger.",
}

export default function TermsOfUsePage() {
  return (
    <StaticPage
      eyebrow="Votre commande"
      title="Conditions d’utilisation"
      introduction="Ces conditions précisent le fonctionnement des commandes en ligne, de la livraison et du retrait chez Bilal Shop."
    >
      <section>
        <h2>Produits et prix</h2>
        <p>
          Les prix sont affichés en dirhams marocains (MAD). Les caractéristiques,
          formats, prix et disponibilités des produits peuvent évoluer. Le prix
          applicable est celui affiché lors de la validation du panier.
        </p>
      </section>
      <section>
        <h2>Commande et paiement</h2>
        <p>
          La commande est enregistrée après sa confirmation. Le paiement est
          demandé à la réception de la commande ou lors du retrait en magasin.
          Bilal Shop peut vous contacter pour confirmer la disponibilité des
          produits et les modalités de remise.
        </p>
      </section>
      <section>
        <h2>Livraison et retrait</h2>
        <p>
          La livraison est proposée à Tanger et dans les environs selon les
          options disponibles au moment de la commande. Elle coûte 15 MAD et
          est offerte dès 300 MAD d’achat. Le retrait au magasin est gratuit.
        </p>
      </section>
      <section>
        <h2>Produits frais et réclamations</h2>
        <p>
          Vérifiez votre commande lors de sa réception. Pour signaler un produit
          manquant, endommagé ou non conforme, contactez rapidement le magasin
          avec votre numéro de commande afin que l’équipe puisse examiner votre
          demande.
        </p>
      </section>
    </StaticPage>
  )
}
