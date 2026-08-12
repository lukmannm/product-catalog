const BASE_URL = 'https://api.escuelajs.co/api/v1'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  })

  if (!res.ok) {
    let message = `Permintaan gagal (${res.status})`
    try {
      const body = await res.json()
      message = body.message || message
    } catch (err) {
      console.error('Gagal membaca body error dari response:', err)
    }
    throw new Error(Array.isArray(message) ? message.join(', ') : message)
  }

  if (res.status === 204) return null
  return res.json()
}

// --- Auth ---
export function login(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  })
}

export function getProfile(token) {
  return request('/auth/profile', {
    headers: { Authorization: `Bearer ${token}` }
  })
}

// --- Products ---
export function getProducts({ offset = 0, limit = 12, title = '' } = {}) {
  const params = new URLSearchParams({ offset, limit })
  if (title) params.set('title', title)
  return request(`/products?${params.toString()}`)
}

export function createProduct(payload) {
  return request('/products/', {
    method: 'POST',
    body: JSON.stringify(payload)
  })
}

// --- Categories ---
export function getCategories() {
  return request('/categories')
}
