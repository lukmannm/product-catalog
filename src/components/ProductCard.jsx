const FALLBACK_IMAGE = 'https://placehold.co/600x400?text=No+Image'

function firstValidImage(images) {
  if (!Array.isArray(images) || images.length === 0) return FALLBACK_IMAGE
  const raw = images[0]
  const cleaned = raw.replace(/[[\]"]/g, '')
  return cleaned.startsWith('http') ? cleaned : FALLBACK_IMAGE
}

const priceFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
})

export default function ProductCard({ product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-ink-200 bg-white transition-shadow hover:shadow-md">
      <div className="aspect-4/3 w-full overflow-hidden bg-ink-100">
        <img
          src={firstValidImage(product.images)}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="w-fit rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-medium text-accent-700">
          {product.category?.name || 'Tanpa kategori'}
        </span>
        <h3 className="line-clamp-2 text-sm font-medium text-ink-900">{product.title}</h3>
        <p className="mt-auto pt-2 text-base font-semibold text-ink-900">
          {priceFormatter.format(product.price)}
        </p>
      </div>
    </article>
  )
}
