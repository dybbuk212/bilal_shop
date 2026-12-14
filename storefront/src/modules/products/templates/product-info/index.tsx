import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info">
      <div className="flex flex-col gap-4">
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b6202e] hover:underline"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}
        <div>
          <h1
            className="font-display text-4xl font-semibold leading-tight tracking-[-0.035em] text-[#292321] xsmall:text-5xl"
            data-testid="product-title"
          >
            {product.title}
          </h1>
          {product.subtitle && (
            <p className="mt-3 text-sm font-medium text-[#8c7b70]">{product.subtitle}</p>
          )}
        </div>
        <p
          className="whitespace-pre-line text-base leading-7 text-[#6f625a]"
          data-testid="product-description"
        >
          {product.description}
        </p>
      </div>
    </div>
  )
}

export default ProductInfo
