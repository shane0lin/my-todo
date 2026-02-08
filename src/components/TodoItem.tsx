import type { Todo } from '../types'

interface Props {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function formatDeadline(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function isOverdue(deadline: string | null, done: boolean): boolean {
  if (!deadline || done) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(deadline + 'T00:00:00') < today
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  const overdue = isOverdue(todo.deadline, todo.done)

  return (
    <li className={`todo-item ${todo.done ? 'done' : ''} ${overdue ? 'overdue' : ''}`}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <div className="todo-content">
        <span className="text">{todo.text}</span>
        <div className="todo-meta">
          <span className={`priority-badge priority-${todo.priority}`}>
            {todo.priority}
          </span>
          {todo.deadline && (
            <span className={`deadline ${overdue ? 'deadline-overdue' : ''}`}>
              Due: {formatDeadline(todo.deadline)}
            </span>
          )}
        </div>
      </div>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        &times;
      </button>
    </li>
  )
}
