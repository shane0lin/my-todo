import type { Filter } from '../types'

interface Props {
  current: Filter
  onChange: (f: Filter) => void
}

const FILTERS: Filter[] = ['all', 'active', 'done']

export function TodoFilters({ current, onChange }: Props) {
  return (
    <div className="filters">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={f === current ? 'active' : ''}
          onClick={() => onChange(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  )
}
