interface Props {
  activeCount: number
  totalCount: number
}

export function StatusBar({ activeCount, totalCount }: Props) {
  if (totalCount === 0) return null

  return (
    <div className="status-bar">
      {activeCount} item{activeCount !== 1 ? 's' : ''} left out of {totalCount}
    </div>
  )
}
