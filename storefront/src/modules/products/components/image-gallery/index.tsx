import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

import { getImageUrl } from "@lib/util/image-loader"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  return (
    <div className="grid gap-4">
      {images.map((image, index) => (
        <div
          key={image.id}
          className="relative aspect-square w-full overflow-hidden rounded-[2rem] bg-[#faf6f0]"
          id={image.id}
        >
          {!!image.url && (
            <Image
              src={getImageUrl(image.url)}
              priority={index === 0}
              className="absolute inset-0 object-cover"
              alt={`Image du produit ${index + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default ImageGallery
