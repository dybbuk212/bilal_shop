import { HttpTypes } from "@medusajs/types"
import { getProductPrice } from "@lib/util/get-product-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({ product })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block h-full"
      aria-label={`Voir ${product.title}`}
    >
      <div
        className="h-full overflow-hidden rounded-3xl border border-[#eee5dc] bg-white transition duration-300 group-hover:-translate-y-1 group-hover:border-[#dfc5ba] group-hover:shadow-[0_18px_45px_rgba(75,48,32,0.1)]"
        data-testid="product-wrapper"
      >
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          alt={product.title}
          size="full"
          isFeatured={isFeatured}
          className="rounded-none border-0 bg-[#faf6f0] shadow-none"
        />
        <div className="p-4 xsmall:p-5">
          {product.subtitle && (
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9b7b68] xsmall:text-xs">
              {product.subtitle}
            </p>
          )}
          <div className="flex items-start justify-between gap-3">
            <h3
              className="font-display text-base font-semibold leading-6 text-[#332a25] xsmall:text-lg"
              data-testid="product-title"
            >
              {product.title}
            </h3>
            <span className="mt-1 text-[#b6202e] transition group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </div>
          <div className="mt-3 flex items-center gap-x-2 font-semibold text-[#a91e2b]">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
