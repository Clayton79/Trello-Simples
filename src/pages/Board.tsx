import React, { useState, useMemo } from 'react'
import { Task } from '../types'
import { BoardColumn } from '../components/BoardColumn'
import { TaskModal } from '../components/TaskModal'
import { SearchFilter } from '../components/SearchFilter'
import { useBoardState } from '../hooks/useBoardState'

export const Board: React.FC = () => {
  const { board, actions } = useBoardState()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedColumnId, setSelectedColumnId] = useState('')
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showAddColumn, setShowAddColumn] = useState(false)
  const [newColumnTitle, setNewColumnTitle] = useState('')

  // Filter tasks based on search and column
  const filteredTasks = useMemo(() => {
    const searchLower = searchTerm.toLowerCase()

    return Object.values(board.tasks).filter(task => {
      const matchesSearch =
        !searchTerm ||
        task.title.toLowerCase().includes(searchLower) ||
        task.description.toLowerCase().includes(searchLower)

      const matchesColumn = !selectedColumnId || task.columnId === selectedColumnId

      return matchesSearch && matchesColumn
    })
  }, [board.tasks, searchTerm, selectedColumnId])

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleSaveTask = (title: string, description: string) => {
    if (editingTask) {
      actions.updateTask(editingTask.id, title, description)
    }
  }

  const handleDeleteTask = () => {
    if (editingTask) {
      actions.deleteTask(editingTask.id)
    }
  }

  const handleAddColumn = () => {
    if (newColumnTitle.trim()) {
      actions.addColumn(newColumnTitle)
      setNewColumnTitle('')
      setShowAddColumn(false)
    }
  }

  const columnOptions = board.columnOrder.map(id => ({
    id,
    title: board.columns[id]?.title || '',
  }))

  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">📋 Task Board</h1>
        <a
          href="#/settings"
          className="btn-secondary"
        >
          Settings
        </a>
      </div>

      {/* Search Filter */}
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedColumn={selectedColumnId}
        onColumnChange={setSelectedColumnId}
        columnOptions={columnOptions}
      />

      {/* Columns Container */}
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6">
        {/* Existing Columns */}
        {board.columnOrder.map(columnId => {
          const column = board.columns[columnId]
          if (!column) return null

          const columnTasks = filteredTasks.filter(task => task.columnId === columnId)

          return (
            <BoardColumn
              key={columnId}
              column={column}
              tasks={columnTasks}
              onAddTask={(cId, title, description) =>
                actions.addTask(cId, title, description)
              }
              onEditTask={handleEditTask}
              onDeleteTask={actions.deleteTask}
              onMoveTask={actions.moveTask}
              onUpdateColumn={actions.updateColumn}
              onDeleteColumn={actions.deleteColumn}
              columnOptions={columnOptions}
            />
          )
        })}

        {/* Add Column Button */}
        <div className="w-80 flex-shrink-0">
          {showAddColumn ? (
            <div className="bg-amber-100 rounded-lg p-4">
              <input
                type="text"
                value={newColumnTitle}
                onChange={e => setNewColumnTitle(e.target.value)}
                className="input-base w-full mb-3"
                placeholder="Column name"
                autoFocus
                onKeyPress={e => {
                  if (e.key === 'Enter') handleAddColumn()
                }}
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAddColumn}
                  className="btn-primary flex-1"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowAddColumn(false)
                    setNewColumnTitle('')
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddColumn(true)}
              className="w-full h-96 flex items-center justify-center bg-amber-200 hover:bg-amber-300 rounded-lg border-2 border-dashed border-amber-400 font-bold text-amber-900 transition-colors text-xl"
            >
              + Add Column
            </button>
          )}
        </div>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        task={editingTask}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTask(null)
        }}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />
    </div>
  )
}
