import { useEffect, useState } from 'react'
import { getProducts } from '../api/client'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Pagination from '../components/Pagination.jsx'

const PAGE_SIZE = 12

export default function Products({ newlyAdded }) {
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const [products, setProducts] = useState([])
  const [hasNextPage, setHasNextPage] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim())
      setPage(1)
      setIsLoading(true)
      setError('')
    }, 350)
    return () => clearTimeout(timer)
  }, [searchInput])

  function handlePageChange(nextPage) {
    setPage(nextPage)
    setIsLoading(true)
    setError('')
  }

  useEffect(() => {
    let cancelled = false

    getProducts({
      offset: (page - 1) * PAGE_SIZE,
      limit: PAGE_SIZE,
      title: debouncedSearch
    })
      .then((data) => {
        if (cancelled) return
        setProducts(data)
        setHasNextPage(data.length === PAGE_SIZE)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Gagal memuat produk')
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [page, debouncedSearch])

  const displayedProducts =
    page === 1 && !debouncedSearch && newlyAdded.length > 0
      ? [...newlyAdded, ...products]
      : products

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-900">Katalog Produk</h1>
          <p className="mt-1 text-sm text-ink-500">Jelajahi produk yang tersedia di toko.</p>
        </div>
        <div className="w-full sm:w-72">
          <SearchBar value={searchInput} onChange={setSearchInput} />
        </div>
      </div>

      <div className="mt-8">
        {isLoading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] animate-pulse rounded-lg bg-ink-100" />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}

        {!isLoading && !error && displayedProducts.length === 0 && (
          <p className="py-16 text-center text-sm text-ink-500">
            Tidak ada produk yang cocok dengan pencarian.
          </p>
        )}

        {!isLoading && !error && displayedProducts.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {!isLoading && !error && (
        <Pagination page={page} hasNextPage={hasNextPage} onPageChange={handlePageChange} />
      )}
    </div>
  )
}