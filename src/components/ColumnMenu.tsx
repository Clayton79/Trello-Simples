import React, { useState } from 'react'

interface ColumnMenuProps {
  columnId: string
  columnTitle: string
  onUpdate: (data: { title: string }) => void
  onDelete: () => void
  onClose: () => void
}

export const ColumnMenu: React.FC<ColumnMenuProps> = ({
  columnTitle,
  onUpdate,
  onDelete,
  onClose,
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [newTitle, setNewTitle] = useState(columnTitle)

  const handleSave = () => {
    if (newTitle.trim() && newTitle !== columnTitle) {
      onUpdate({ title: newTitle })
    }
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-3">
        <input
          type="text"
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          className="input-base w-full text-sm mb-2"
          autoFocus
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="btn-primary text-sm flex-1"
          >
            Save
          </button>
          <button
            onClick={() => {
              setIsEditing(false)
              setNewTitle(columnTitle)
            }}
            className="btn-secondary text-sm flex-1"
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
      <button
        onClick={() => setIsEditing(true)}
        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 border-b border-gray-100"
      >
        Rename
      </button>
      <button
        onClick={() => {
          onDelete()
          onClose()
        }}
        className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50"
      >
        Delete
      </button>
    </div>
  )
}
