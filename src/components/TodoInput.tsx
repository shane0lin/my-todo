import { useState } from 'react'
import type { Priority } from '../types'

interface Props {
  onAdd: (text: string, priority: Priority, deadline: string | null) => void
}

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [deadline, setDeadline] = useState('')

  const handleSubmit = () => {
    if (!text.trim()) return
    onAdd(text, priority, deadline || null)
    setText('')
    setDeadline('')
    setPriority('medium')
  }

  return (
    <div className="input-section">
      <div className="input-row">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          autoFocus
        />
        <button className="add-btn" onClick={handleSubmit}>Add</button>
      </div>
      <div className="input-options">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
      </div>
    </div>
  )
}
