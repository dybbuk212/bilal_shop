import Image from "next/image"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <section className="overflow-hidden border-b border-[#eadfd5] bg-[#fff6ed]">
      <div className="content-container grid min-h-[660px] items-center gap-12 py-14 small:grid-cols-[1.05fr_0.95fr] small:py-20">
        <div className="relative z-10 flex max-w-2xl flex-col items-start">
          <div className="mb-7 flex items-center gap-2 rounded-full border border-[#e7cfc3] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9f2430]">
            <span className="h-2 w-2 rounded-full bg-[#c42635]" />
            Votre épicerie de quartier à Tanger
          </div>
          <h1 className="font-display text-[3.4rem] font-semibold leading-[0.98] tracking-[-0.045em] text-[#292321] xsmall:text-[4.5rem] small:text-[5.4rem]">
            Vos courses,
            <span className="mt-2 block text-[#b6202e]">simplement bonnes.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[#6f625a] xsmall:text-lg xsmall:leading-8">
            Des produits frais, des saveurs d’ici et tous vos indispensables.
            Commandez en ligne et laissez-vous porter jusqu’à votre porte.
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 xsmall:w-auto xsmall:flex-row">
            <LocalizedClientLink
              href="/store"
              className="inline-flex h-13 items-center justify-center rounded-full bg-[#b6202e] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(182,32,46,0.2)] transition hover:-translate-y-0.5 hover:bg-[#971925]"
            >
              Faire mes courses
              <span className="ml-3 text-lg" aria-hidden="true">→</span>
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/collections/indispensables"
              className="inline-flex items-center justify-center rounded-full border border-[#d9c9bc] bg-white px-7 py-4 text-sm font-semibold text-[#3c322d] transition hover:border-[#b6202e] hover:text-[#b6202e]"
            >
              Voir les indispensables
            </LocalizedClientLink>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#6f625a]">
            <span className="flex items-center gap-2">
              <span className="text-[#b6202e]">✓</span> Fraîcheur sélectionnée
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[#b6202e]">✓</span> Paiement à la livraison
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] small:mr-0">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full border-[28px] border-[#f3d8c8]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tr-[7rem] bg-[#eadfd5] shadow-[0_30px_70px_rgba(80,48,30,0.16)]">
            <Image
              src="/images/hero-epicerie.jpg"
              alt="Sélection de produits frais et d’épicerie Bilal Shop"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 540px"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 max-w-[250px] rounded-2xl bg-white p-5 shadow-[0_16px_45px_rgba(70,42,28,0.16)] xsmall:-left-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a16b4d]">
              Livraison offerte
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#292321]">
              Dès 300 MAD
            </p>
            <p className="mt-1 text-xs leading-5 text-[#7b6c63]">
              À Tanger et dans les environs
            </p>
          </div>
          <div className="absolute -right-3 top-8 rounded-full bg-[#b6202e] px-5 py-3 text-sm font-semibold text-white shadow-lg xsmall:-right-8">
            Retrait gratuit en magasin
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
