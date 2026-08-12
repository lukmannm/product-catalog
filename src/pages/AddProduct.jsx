import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProduct, getCategories } from '../api/client'

const TITLE_MAX_LENGTH = 150
const FALLBACK_IMAGE = 'https://placehold.co/600x400'

const initialForm = {
  title: '',
  price: '',
  description: '',
  categoryId: '',
  images: ''
}

export default function AddProduct({ onProductAdded, onNotify }) {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [categoriesError, setCategoriesError] = useState('')
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategoriesError('Gagal memuat daftar kategori'))
  }, [])

  function validate(values) {
    const next = {}
    if (!values.title.trim()) next.title = 'Nama produk wajib diisi'
    else if (values.title.length > TITLE_MAX_LENGTH)
      next.title = `Maksimal ${TITLE_MAX_LENGTH} karakter`

    if (values.price === '' || Number.isNaN(Number(values.price)))
      next.price = 'Harga wajib berupa angka'
    else if (Number(values.price) <= 0) next.price = 'Harga harus lebih dari 0'

    if (!values.categoryId) next.categoryId = 'Kategori wajib dipilih'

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

    const images = form.images
      .split(',')
      .map((url) => url.trim())
      .filter(Boolean)

    const payload = {
      title: form.title.trim(),
      price: Number(form.price),
      description: form.description.trim() || 'Tidak ada deskripsi',
      categoryId: Number(form.categoryId),
      images: images.length > 0 ? images : [FALLBACK_IMAGE]
    }

    setIsSubmitting(true)
    try {
      const created = await createProduct(payload)
      onProductAdded(created)
      onNotify({ type: 'success', message: `Produk "${created.title}" berhasil ditambahkan.` })
      navigate('/')
    } catch (err) {
      onNotify({ type: 'error', message: err.message || 'Gagal menambahkan produk' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-lg px-6 py-10">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Tambah Produk Baru</h1>
      <p className="mt-1 text-sm text-ink-500">Lengkapi form berikut untuk menambahkan produk ke katalog.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
        <div>
          <label htmlFor="title" className="field-label">
            Nama Produk
          </label>
          <input
            id="title"
            type="text"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="field-input"
            placeholder="Contoh: Kemeja Linen"
            maxLength={TITLE_MAX_LENGTH}
          />
          <div className="mt-1 flex items-center justify-between">
            {errors.title ? (
              <p className="field-error">{errors.title}</p>
            ) : (
              <span className="text-xs text-ink-400">{form.title.length}/{TITLE_MAX_LENGTH}</span>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="price" className="field-label">
            Harga (USD)
          </label>
          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => handleChange('price', e.target.value)}
            className="field-input"
            placeholder="0"
          />
          {errors.price && <p className="field-error">{errors.price}</p>}
        </div>

        <div>
          <label htmlFor="categoryId" className="field-label">
            Kategori
          </label>
          <select
            id="categoryId"
            value={form.categoryId}
            onChange={(e) => handleChange('categoryId', e.target.value)}
            className="field-input"
          >
            <option value="">Pilih kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && <p className="field-error">{errors.categoryId}</p>}
          {categoriesError && <p className="field-error">{categoriesError}</p>}
        </div>

        <div>
          <label htmlFor="description" className="field-label">
            Deskripsi <span className="font-normal text-ink-400">(opsional)</span>
          </label>
          <textarea
            id="description"
            rows={3}
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="field-input resize-none"
            placeholder="Deskripsikan produk secara singkat"
          />
        </div>

        <div>
          <label htmlFor="images" className="field-label">
            URL Gambar <span className="font-normal text-ink-400">(opsional, pisahkan dengan koma)</span>
          </label>
          <input
            id="images"
            type="text"
            value={form.images}
            onChange={(e) => handleChange('images', e.target.value)}
            className="field-input"
            placeholder="https://contoh.com/gambar.jpg"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
            {isSubmitting ? 'Menyimpan...' : 'Simpan Produk'}
          </button>
          <button type="button" onClick={() => navigate('/')} className="btn-secondary">
            Batal
          </button>
        </div>
      </form>
    </div>
  )
}
