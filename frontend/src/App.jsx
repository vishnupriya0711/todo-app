import { useEffect, useState } from 'react'
import { getTodos, createTodo, updateTodo, deleteTodo } from './api.js'

export default function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch(() => setError('Could not reach the server. If it was asleep, wait a minute and refresh.'))
      .finally(() => setLoading(false))
  }, [])

  async function handleAdd(event) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    try {
      const created = await createTodo(trimmed)
      setTodos([created, ...todos])
      setTitle('')
      setError('')
    } catch {
      setError('Could not add the todo.')
    }
  }

  async function handleToggle(todo) {
    try {
      const updated = await updateTodo({ ...todo, completed: !todo.completed })
      setTodos(todos.map((t) => (t.id === updated.id ? updated : t)))
      setError('')
    } catch {
      setError('Could not update the todo.')
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id)
      setTodos(todos.filter((t) => t.id !== id))
      setError('')
    } catch {
      setError('Could not delete the todo.')
    }
  }

  const remaining = todos.filter((t) => !t.completed).length

  return (
    <main className="app">
      <h1>Todo List</h1>

      <form className="add-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          maxLength={255}
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="hint">Loading… (the free server can take about a minute to wake up)</p>
      ) : todos.length === 0 ? (
        <p className="hint">Nothing here yet. Add your first todo above.</p>
      ) : (
        <>
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={todo.completed ? 'done' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo)}
                  />
                  <span>{todo.title}</span>
                </label>
                <button
                  className="delete"
                  onClick={() => handleDelete(todo.id)}
                  aria-label={`Delete ${todo.title}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <p className="hint">{remaining} of {todos.length} remaining</p>
        </>
      )}
    </main>
  )
}
