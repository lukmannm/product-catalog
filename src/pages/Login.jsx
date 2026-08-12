import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const DEMO_ACCOUNT = { username: 'john@mail.com', password: 'changeme' }

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/'

  const [form, setForm] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function validate(values) {
    const next = {}
    if (!values.username.trim()) next.username = 'Username wajib diisi'
    if (!values.password.trim()) next.password = 'Password wajib diisi'
    return next
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setApiError('')
    setIsSubmitting(true)
    try {
      await login(form.username.trim(), form.password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setApiError(err.message || 'Username atau password salah')
    } finally {
      setIsSubmitting(false)
    }
  }

  function fillDemo() {
    setForm(DEMO_ACCOUNT)
    setErrors({})
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-6 py-12">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Masuk ke akun</h1>
      <p className="mt-1 text-sm text-ink-500">
        Login untuk dapat menambahkan produk baru ke katalog.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
        <div>
          <label htmlFor="username" className="field-label">
            Username
          </label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            value={form.username}
            onChange={(e) => handleChange('username', e.target.value)}
            className="field-input"
            placeholder="john@mail.com"
          />
          {errors.username && <p className="field-error">{errors.username}</p>}
        </div>

        <div>
          <label htmlFor="password" className="field-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => handleChange('password', e.target.value)}
            className="field-input"
            placeholder="••••••••"
          />
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>

        {apiError && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{apiError}</p>
        )}

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
          {isSubmitting ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

      <button
        type="button"
        onClick={fillDemo}
        className="mt-4 text-xs text-ink-400 underline decoration-dotted underline-offset-2 hover:text-ink-600"
      >
        Isi otomatis akun demo API
      </button>
    </div>
  )
}
