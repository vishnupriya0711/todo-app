// The backend URL is injected at build time.
// Local:  frontend/.env          -> VITE_API_URL=http://localhost:8080
// Vercel: Environment Variables  -> VITE_API_URL=https://<your-app>.onrender.com
const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`)
  }
  return response.status === 204 ? null : response.json()
}

export const getTodos = () => request('/api/todos')

export const createTodo = (title) =>
  request('/api/todos', { method: 'POST', body: JSON.stringify({ title }) })

export const updateTodo = (todo) =>
  request(`/api/todos/${todo.id}`, { method: 'PUT', body: JSON.stringify(todo) })

export const deleteTodo = (id) => request(`/api/todos/${id}`, { method: 'DELETE' })
