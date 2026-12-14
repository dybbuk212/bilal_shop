import { Heading } from "@medusajs/ui"
import React from "react"

const Help = () => {
  return (
    <div className="mt-6 rounded-2xl bg-[#fff6ed] p-5">
      <Heading className="text-base-semi">Besoin d’aide ?</Heading>
      <p className="mt-2 text-sm leading-6 text-[#6f625a]">
        Pour toute question sur votre commande, un retour ou un échange,
        présentez votre numéro de commande à l’équipe du magasin Bilal Shop,
        Centre commercial MCSS, rue Aicha Moussafer à Tanger.
      </p>
    </div>
  )
}

export default Help
