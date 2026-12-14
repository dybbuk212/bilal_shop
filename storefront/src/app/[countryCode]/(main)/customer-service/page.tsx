import { Metadata } from "next"
import StaticPage from "@modules/common/components/static-page"

export const metadata: Metadata = {
  title: "Service client | Bilal Shop",
  description: "Besoin d’aide avec votre commande Bilal Shop à Tanger ?",
}

export default function CustomerServicePage() {
  return (
    <StaticPage
      eyebrow="À votre écoute"
      title="Service client"
      introduction="Une question sur un produit, une livraison ou une commande ? L’équipe Bilal Shop vous accueille au magasin de Tanger."
    >
      <section>
        <h2>Nous contacter</h2>
        <p>
          Rendez-vous au RDC n° 10, Centre commercial MCSS, rue Aicha
          Moussafer à Tanger. Pour toute question liée à une commande, munissez-vous
          de son numéro afin de faciliter sa recherche.
        </p>
      </section>
      <section>
        <h2>Livraison</h2>
        <p>
          La livraison à Tanger et dans les environs coûte 15 MAD. Elle est
          offerte dès 300 MAD d’achat. Le créneau de remise est confirmé avec
          vous après la commande.
        </p>
      </section>
      <section>
        <h2>Retrait gratuit</h2>
        <p>
          Choisissez le retrait lors de la commande pour récupérer vos courses
          gratuitement au magasin.
        </p>
      </section>
    </StaticPage>
  )
}
