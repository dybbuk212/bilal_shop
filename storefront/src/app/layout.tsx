import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: "Bilal Shop | Votre épicerie à Tanger",
  description:
    "Fruits et légumes frais, produits du quotidien et saveurs du Maroc. Commandez en ligne, payez à la livraison ou retirez gratuitement en magasin.",
  openGraph: {
    title: "Bilal Shop | Votre épicerie à Tanger",
    description:
      "Vos courses fraîches et vos indispensables, disponibles en ligne à Tanger.",
    locale: "fr_MA",
    type: "website",
  },
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-mode="light">
      <body className="bg-[#fffdf9] text-[#292321] antialiased">
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
