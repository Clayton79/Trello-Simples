import React from 'react'

interface SearchFilterProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  selectedColumn: string
  onColumnChange: (columnId: string) => void
  columnOptions: { id: string; title: string }[]
}

export const SearchFilter: React.FC<SearchFilterProps> = ({
  searchTerm,
  onSearchChange,
  selectedColumn,
  onColumnChange,
  columnOptions,
}) => {
  return (
    <div className="flex gap-3 mb-6">
      <div className="flex-1">
        <input
          type="text"
          value={searchTerm}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="input-base w-full"
        />
      </div>
      <select
        value={selectedColumn}
        onChange={e => onColumnChange(e.target.value)}
        className="input-base"
      >
        <option value="">All Columns</option>
        {columnOptions.map(col => (
          <option key={col.id} value={col.id}>
            {col.title}
          </option>
        ))}
      </select>
    </div>
  )
}
