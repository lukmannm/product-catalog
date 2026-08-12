import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="border-b border-ink-200 bg-ink-50/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight text-ink-900">
          Toko<span className="text-accent-600">.</span>
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          <Link to="/" className="text-ink-600 hover:text-ink-900">
            Produk
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/products/new" className="text-ink-600 hover:text-ink-900">
                Tambah Produk
              </Link>
              <span className="hidden text-ink-400 sm:inline">|</span>
              <span className="hidden text-ink-500 sm:inline">{user?.name}</span>
              <button onClick={handleLogout} className="btn-secondary py-1.5 text-sm">
                Keluar
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-primary py-1.5 text-sm">
              Masuk
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
