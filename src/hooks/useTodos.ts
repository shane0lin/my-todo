import { useState, useEffect, useMemo } from 'react'
import type { Todo, Filter, Priority } from '../types'

const STORAGE_KEY = 'todos'

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 }

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.map((t: Todo) => ({
          ...t,
          priority: t.priority ?? 'medium',
          deadline: t.deadline ?? null,
        }))
      : []
  } catch {
    return []
  }
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (text: string, priority: Priority, deadline: string | null) => {
    if (!text.trim()) return
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: text.trim(), done: false, priority, deadline },
    ])
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const filteredTodos = useMemo(() => {
    const filtered = todos.filter((t) => {
      if (filter === 'active') return !t.done
      if (filter === 'done') return t.done
      return true
    })
    return filtered.sort(
      (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
    )
  }, [todos, filter])

  const activeCount = useMemo(() => todos.filter((t) => !t.done).length, [todos])
  const totalCount = todos.length

  return {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    activeCount,
    totalCount,
  }
}
