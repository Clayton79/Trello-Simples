import React, { useState } from 'react'
import { Task } from '../types'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
  onMove: (taskId: string, columnId: string) => void
  columnOptions: { id: string; title: string }[]
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onMove,
  columnOptions,
}) => {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="card-base mb-3 bg-yellow-50 border-l-4 border-amber-500 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 break-words">{task.title}</h3>
          {task.description && (
            <p className="text-sm text-gray-600 mt-1 break-words">{task.description}</p>
          )}
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-gray-500 hover:text-gray-900"
            title="Options"
          >
            ⋮
          </button>
          {showMenu && (
            <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              <button
                onClick={() => {
                  onEdit(task)
                  setShowMenu(false)
                }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 border-b border-gray-100"
              >
                Edit
              </button>
              {columnOptions.length > 0 && (
                <>
                  <div className="px-3 py-2 text-xs font-bold text-gray-700">Move to:</div>
                  {columnOptions
                    .filter(col => col.id !== task.columnId)
                    .map(col => (
                      <button
                        key={col.id}
                        onClick={() => {
                          onMove(task.id, col.id)
                          setShowMenu(false)
                        }}
                        className="w-full text-left px-6 py-2 text-sm hover:bg-gray-100"
                      >
                        {col.title}
                      </button>
                    ))}
                </>
              )}
              <button
                onClick={() => {
                  if (window.confirm('Delete this task?')) {
                    onDelete(task.id)
                  }
                  setShowMenu(false)
                }}
                className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="text-xs text-gray-500 mt-2">
        {new Date(task.updatedAt).toLocaleDateString()}
      </div>
    </div>
  )
}
