import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoFilters } from './components/TodoFilters'
import { TodoList } from './components/TodoList'
import { StatusBar } from './components/StatusBar'
import './App.css'

function App() {
  const {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    activeCount,
    totalCount,
  } = useTodos()

  return (
    <div className="container">
      <h1>Todo List</h1>
      <TodoInput onAdd={addTodo} />
      <TodoFilters current={filter} onChange={setFilter} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <StatusBar activeCount={activeCount} totalCount={totalCount} />
    </div>
  )
}

export default App
