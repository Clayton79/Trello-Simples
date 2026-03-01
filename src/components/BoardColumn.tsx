import React, { useState } from 'react'
import { Column, Task } from '../types'
import { TaskCard } from './TaskCard'
import { ColumnMenu } from './ColumnMenu'

interface BoardColumnProps {
  column: Column
  tasks: Task[]
  onAddTask: (columnId: string, title: string, description: string) => void
  onEditTask: (task: Task) => void
  onDeleteTask: (taskId: string) => void
  onMoveTask: (taskId: string, columnId: string) => void
  onUpdateColumn: (columnId: string, title: string) => void
  onDeleteColumn: (columnId: string) => void
  columnOptions: { id: string; title: string }[]
}

export const BoardColumn: React.FC<BoardColumnProps> = ({
  column,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onMoveTask,
  onUpdateColumn,
  onDeleteColumn,
  columnOptions,
}) => {
  const [isAdding, setIsAdding] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [showMenu, setShowMenu] = useState(false)

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(column.id, newTaskTitle, '')
      setNewTaskTitle('')
      setIsAdding(false)
    }
  }

  return (
    <div className="bg-amber-100 rounded-lg p-4 min-h-96 flex flex-col w-80 flex-shrink-0">
      {/* Column Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-900 flex-1">{column.title}</h2>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-gray-600 hover:text-gray-900"
            title="Column options"
          >
            ⋮
          </button>
          {showMenu && (
            <ColumnMenu
              columnId={column.id}
              columnTitle={column.title}
              onUpdate={({ title }: { title: string }) => {
                onUpdateColumn(column.id, title)
                setShowMenu(false)
              }}
              onDelete={() => {
                if (window.confirm(`Delete column "${column.title}"?`)) {
                  onDeleteColumn(column.id)
                }
                setShowMenu(false)
              }}
              onClose={() => setShowMenu(false)}
            />
          )}
        </div>
      </div>

      {/* Task Counter */}
      <div className="text-sm text-gray-600 mb-4">
        {tasks.length} task{tasks.length !== 1 ? 's' : ''}
      </div>

      {/* Tasks List */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-2">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onMove={onMoveTask}
            columnOptions={columnOptions}
          />
        ))}
      </div>

      {/* Add Task Section */}
      <div className="pt-4 border-t border-amber-300">
        {isAdding ? (
          <div className="space-y-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              className="input-base w-full text-sm"
              placeholder="Task title"
              autoFocus
              onKeyPress={e => {
                if (e.key === 'Enter') handleAddTask()
              }}
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddTask}
                className="btn-primary text-sm flex-1"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setIsAdding(false)
                  setNewTaskTitle('')
                }}
                className="btn-secondary text-sm flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-2 text-amber-700 hover:text-amber-900 font-medium border-dashed border-2 border-amber-300 rounded-lg hover:border-amber-500 transition-colors"
          >
            + Add Task
          </button>
        )}
      </div>
    </div>
  )
}
