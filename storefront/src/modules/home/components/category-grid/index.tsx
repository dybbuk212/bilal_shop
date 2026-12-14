import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const cardColors = [
  "bg-[#edf4e8]",
  "bg-[#fff0e4]",
  "bg-[#f8e9e9]",
  "bg-[#f3ecdf]",
  "bg-[#eaf2f2]",
  "bg-[#f5eaf2]",
]

export default function CategoryGrid({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) {
  const rootCategories = categories
    .filter((category) => !category.parent_category)
    .slice(0, 6)

  if (!rootCategories.length) {
    return null
  }

  return (
    <section id="rayons" className="content-container py-16 small:py-24">
      <div className="mb-9 flex flex-col justify-between gap-4 xsmall:flex-row xsmall:items-end">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#b6202e]">
            Tout pour votre quotidien
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#292321] xsmall:text-5xl">
            Explorez nos rayons
          </h2>
        </div>
        <LocalizedClientLink
          href="/store"
          className="text-sm font-semibold text-[#8f1d28] hover:underline"
        >
          Voir tous les produits →
        </LocalizedClientLink>
      </div>
      <div className="grid grid-cols-1 gap-4 xsmall:grid-cols-2 small:grid-cols-3">
        {rootCategories.map((category, index) => (
          <LocalizedClientLink
            key={category.id}
            href={`/categories/${category.handle}`}
            className={`group flex min-h-[210px] flex-col justify-between rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(70,45,30,0.1)] ${cardColors[index % cardColors.length]}`}
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#806f63]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-lg text-[#9f2430] transition group-hover:rotate-[-35deg]">
                ↗
              </span>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#332a25]">
                {category.name}
              </h3>
              {category.description && (
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#75665c]">
                  {category.description}
                </p>
              )}
            </div>
          </LocalizedClientLink>
        ))}
      </div>
    </section>
  )
}
