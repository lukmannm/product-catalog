export default function Pagination({ page, hasNextPage, onPageChange }) {
  const showPrevious = page > 1
  const showNext = hasNextPage

  return (
    <div className="flex items-center justify-center gap-3 pt-4">
      {showPrevious && (
        <button
          onClick={() => onPageChange(page - 1)}
          className="btn-secondary py-1.5 text-sm"
        >
          Sebelumnya
        </button>
      )}

      <span className="text-sm text-ink-500">Halaman {page}</span>

      {showNext && (
        <button
          onClick={() => onPageChange(page + 1)}
          className="btn-secondary py-1.5 text-sm"
        >
          Berikutnya
        </button>
      )}
    </div>
  )
}