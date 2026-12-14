import { Metadata } from "next"
import StaticPage from "@modules/common/components/static-page"

export const metadata: Metadata = {
  title: "Politique de confidentialité | Bilal Shop",
  description: "Politique de confidentialité de la boutique Bilal Shop à Tanger.",
}

export default function PrivacyPolicyPage() {
  return (
    <StaticPage
      eyebrow="Vos données"
      title="Politique de confidentialité"
      introduction="Bilal Shop collecte uniquement les informations nécessaires au fonctionnement de votre compte et au traitement de vos commandes."
    >
      <section>
        <h2>Données collectées</h2>
        <p>
          Lors d’une commande ou de la création d’un compte, nous pouvons
          enregistrer votre nom, votre adresse e-mail, votre numéro de
          téléphone, vos adresses et le contenu de vos commandes.
        </p>
      </section>
      <section>
        <h2>Utilisation</h2>
        <p>
          Ces informations servent à préparer et livrer vos commandes, gérer
          votre compte, répondre à vos demandes et assurer la sécurité de la
          boutique. Bilal Shop ne vend pas vos données personnelles.
        </p>
      </section>
      <section>
        <h2>Cookies</h2>
        <p>
          Des cookies techniques sont utilisés pour conserver votre panier,
          votre session et votre région. Ils sont nécessaires au fonctionnement
          du service.
        </p>
      </section>
      <section>
        <h2>Vos droits</h2>
        <p>
          Pour demander l’accès, la rectification ou la suppression de vos
          données, adressez-vous à l’équipe Bilal Shop au Centre commercial
          MCSS, rue Aicha Moussafer à Tanger.
        </p>
      </section>
    </StaticPage>
  )
}
