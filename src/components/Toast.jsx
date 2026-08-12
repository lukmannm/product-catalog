export default function Toast({ toast, onDismiss }) {
  if (!toast) return null

  const isError = toast.type === 'error'

  return (
    <div className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2">
      <div
        role="status"
        className={`flex items-start gap-3 rounded-md border px-4 py-3 text-sm shadow-lg ${
          isError
            ? 'border-red-200 bg-red-50 text-red-800'
            : 'border-accent-200 bg-white text-ink-800'
        }`}
      >
        <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${isError ? 'bg-red-500' : 'bg-accent-500'}`} />
        <p className="flex-1">{toast.message}</p>
        <button onClick={onDismiss} className="text-ink-400 hover:text-ink-700">
          &times;
        </button>
      </div>
    </div>
  )
}
