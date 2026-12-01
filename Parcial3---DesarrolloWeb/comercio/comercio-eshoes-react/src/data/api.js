const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(data?.error || `Error ${res.status}`)
  }
  return data
}

function createCrudClient(resource) {
  const base = `/api/${resource}`
  return {
    getAll: () => request(base),
    getById: (id) => request(`${base}/${id}`),
    create: (payload) => request(base, { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) => request(`${base}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    remove: (id) => request(`${base}/${id}`, { method: 'DELETE' }),
  }
}

export const productsApi = createCrudClient('products')
export const categoriesApi = createCrudClient('categories')
