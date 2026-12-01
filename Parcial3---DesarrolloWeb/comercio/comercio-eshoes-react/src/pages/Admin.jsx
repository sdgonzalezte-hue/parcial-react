import { useEffect, useState } from 'react'
import { categoriesApi } from '../data/api.js'
import { useProducts } from '../data/ProductsContext.jsx'

const emptyCategory = { name: '', description: '' }
const emptyProduct = {
  name: '',
  price: '',
  image: '/assets/img/category_img_01.jpg',
  sizes: 'S/M/L/X/XL',
  rating: 4,
  brand: 'Easy Wear',
  colors: 'White / Black',
  description: '',
  reviews: 0,
}

function CategoriesCrud() {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyCategory)
  const [editingId, setEditingId] = useState(null)
  const [status, setStatus] = useState('')

  const loadCategories = async () => {
    try {
      const data = await categoriesApi.getAll()
      setCategories(data)
    } catch (err) {
      setStatus(`Error al cargar categorías: ${err.message}`)
    }
  }

  useEffect(() => {
    loadCategories()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('')
    try {
      if (editingId) {
        const updated = await categoriesApi.update(editingId, form)
        setCategories((prev) => prev.map((c) => (c.id === editingId ? updated : c)))
        setStatus('Categoría actualizada')
      } else {
        const created = await categoriesApi.create(form)
        setCategories((prev) => [...prev, created])
        setStatus('Categoría creada')
      }
      setForm(emptyCategory)
      setEditingId(null)
    } catch (err) {
      setStatus(`Error: ${err.message}`)
    }
  }

  const startEdit = (cat) => {
    setEditingId(cat.id)
    setForm({ name: cat.name, description: cat.description || '' })
  }

  const handleDelete = async (id) => {
    setStatus('')
    try {
      await categoriesApi.remove(id)
      setCategories((prev) => prev.filter((c) => c.id !== id))
      if (editingId === id) {
        setEditingId(null)
        setForm(emptyCategory)
      }
      setStatus('Categoría eliminada')
    } catch (err) {
      setStatus(`Error: ${err.message}`)
    }
  }

  return (
    <div className="card shadow-sm mb-5">
      <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
        <h3 className="h5 mb-0">CRUD de Categorías</h3>
        <button type="button" className="btn btn-sm btn-light" onClick={loadCategories}>
          Recargar
        </button>
      </div>
      <div className="card-body">
        {status && <div className="alert alert-info py-2">{status}</div>}

        <form onSubmit={handleSubmit} className="row g-2 mb-4">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre de categoría"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Descripción"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="col-md-3 d-flex gap-2">
            <button type="submit" className="btn btn-success flex-fill">
              {editingId ? 'Actualizar' : 'Agregar'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyCategory)
                }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="table-responsive">
          <table className="table table-striped align-middle mb-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">
                    No hay categorías registradas
                  </td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat.id}>
                    <td>{cat.id}</td>
                    <td>{cat.name}</td>
                    <td>{cat.description}</td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => startEdit(cat)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(cat.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ProductsCrud() {
  const { products, createProduct, updateProduct, deleteProduct, refreshProducts } = useProducts()
  const [form, setForm] = useState(emptyProduct)
  const [editingId, setEditingId] = useState(null)
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('')
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        rating: Number(form.rating),
        reviews: Number(form.reviews),
      }
      if (editingId) {
        await updateProduct(editingId, payload)
        setStatus('Producto actualizado')
      } else {
        await createProduct(payload)
        setStatus('Producto creado')
      }
      setForm(emptyProduct)
      setEditingId(null)
    } catch (err) {
      setStatus(`Error: ${err.message}`)
    }
  }

  const startEdit = (p) => {
    setEditingId(p.id)
    setForm({
      name: p.name || '',
      price: p.price ?? '',
      image: p.image || '/assets/img/category_img_01.jpg',
      sizes: p.sizes || 'S/M/L/X/XL',
      rating: p.rating ?? 4,
      brand: p.brand || 'Easy Wear',
      colors: p.colors || 'White / Black',
      description: p.description || '',
      reviews: p.reviews ?? 0,
    })
  }

  const handleDelete = async (id) => {
    setStatus('')
    try {
      await deleteProduct(id)
      if (editingId === id) {
        setEditingId(null)
        setForm(emptyProduct)
      }
      setStatus('Producto eliminado')
    } catch (err) {
      setStatus(`Error: ${err.message}`)
    }
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
        <h3 className="h5 mb-0">CRUD de Productos</h3>
        <button type="button" className="btn btn-sm btn-light" onClick={refreshProducts}>
          Recargar
        </button>
      </div>
      <div className="card-body">
        {status && <div className="alert alert-info py-2">{status}</div>}

        <form onSubmit={handleSubmit} className="row g-2 mb-4">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              step="0.01"
              className="form-control"
              placeholder="Precio"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Marca"
              value={form.brand}
              onChange={(e) => setForm({ ...form, brand: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Tallas (S/M/L)"
              value={form.sizes}
              onChange={(e) => setForm({ ...form, sizes: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Ruta de imagen"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Colores"
              value={form.colors}
              onChange={(e) => setForm({ ...form, colors: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              min="1"
              max="5"
              className="form-control"
              placeholder="Rating"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Descripción"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-success">
              {editingId ? 'Actualizar Producto' : 'Agregar Producto'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyProduct)
                }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="table-responsive">
          <table className="table table-striped align-middle mb-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Marca</th>
                <th>Tallas</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-3">
                    No hay productos registrados
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>${Number(p.price).toFixed(2)}</td>
                    <td>{p.brand}</td>
                    <td>{p.sizes}</td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => startEdit(p)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(p.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default function Admin() {
  return (
    <div className="container py-5">
      <h1 className="h2 mb-4">Panel de Administración</h1>
      <CategoriesCrud />
      <ProductsCrud />
    </div>
  )
}
