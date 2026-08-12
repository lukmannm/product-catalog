import { useCallback, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Toast from './components/Toast.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Products from './pages/Products.jsx'
import AddProduct from './pages/AddProduct.jsx'

export default function App() {
  const [newlyAdded, setNewlyAdded] = useState([])
  const [toast, setToast] = useState(null)

  const handleProductAdded = useCallback((product) => {
    setNewlyAdded((prev) => [product, ...prev])
  }, [])

  const notify = useCallback((toastData) => {
    setToast(toastData)
    setTimeout(() => setToast(null), 3500)
  }, [])

  return (
    <div className="min-h-screen bg-ink-50">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Products newlyAdded={newlyAdded} />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/products/new"
            element={
              <ProtectedRoute>
                <AddProduct onProductAdded={handleProductAdded} onNotify={notify} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
