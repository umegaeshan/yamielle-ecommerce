import { useState } from 'react'
import { ImageIcon, ZoomIn, ZoomOut } from 'lucide-react'

function ProductGallery({ product }) {
  const images = [
    ...new Set([
      product.image,
      ...(Array.isArray(product.images)
        ? product.images
        : []),
    ].filter(Boolean)),
  ]

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  const selectedImage = images[selectedIndex]

  if (images.length === 0) {
    return (
      <div className="flex aspect-square items-center
        justify-center rounded-card bg-brand-blush/30">

        <ImageIcon
          size={64}
          strokeWidth={1}
          className="text-brand-rose"
        />

      </div>
    )
  }

  return (
    <div>

      {/* Main Product Image */}
      <button
        type="button"
        onClick={() => setIsZoomed(previous => !previous)}
        aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
        aria-pressed={isZoomed}
        className="relative block aspect-square w-full
          cursor-zoom-in overflow-hidden rounded-card
          bg-brand-blush/30"
      >

        <img
          src={selectedImage}
          alt={product.name}
          className={`h-full w-full object-contain p-8
            motion-safe:transition-transform
            motion-safe:duration-500 ${
              isZoomed ? 'scale-150' : 'scale-100'
            }`}
        />

        <span className="absolute right-4 top-4 flex
          h-11 w-11 items-center justify-center
          rounded-full bg-white text-brand-burgundy">

          {isZoomed
            ? <ZoomOut size={20} />
            : <ZoomIn size={20} />}

        </span>

      </button>

      {/* Image Thumbnails */}
      {images.length > 1 && (

        <div className="mt-4 flex gap-3 overflow-x-auto">

          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show product image ${index + 1}`}
              aria-pressed={selectedIndex === index}
              onClick={() => {
                setSelectedIndex(index)
                setIsZoomed(false)
              }}
              className={`h-20 w-20 shrink-0
                overflow-hidden rounded-lg border-2 ${
                  selectedIndex === index
                    ? 'border-brand-burgundy'
                    : 'border-brand-blush'
                }`}
            >

              <img
                src={image}
                alt=""
                className="h-full w-full object-contain"
              />

            </button>
          ))}

        </div>

      )}

    </div>
  )
}

export default ProductGallery