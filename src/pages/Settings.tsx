import React, { useRef } from 'react'
import { useBoardState } from '../hooks/useBoardState'

export const Settings: React.FC = () => {
  const { actions } = useBoardState()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      actions.importBoard(file)
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">⚙️ Settings</h1>
        <a href="#/" className="btn-secondary">
          Back to Board
        </a>
      </div>

      {/* Settings Cards */}
      <div className="space-y-6">
        {/* Export Section */}
        <div className="card-base border-l-4 border-amber-500">
          <h2 className="text-lg font-bold text-gray-900 mb-2">📥 Export Board</h2>
          <p className="text-gray-600 mb-4">
            Download your board as a JSON file. This includes all columns, tasks, and descriptions.
          </p>
          <button
            onClick={actions.exportBoard}
            className="btn-primary"
          >
            Download JSON
          </button>
        </div>

        {/* Import Section */}
        <div className="card-base border-l-4 border-amber-500">
          <h2 className="text-lg font-bold text-gray-900 mb-2">📤 Import Board</h2>
          <p className="text-gray-600 mb-4">
            Upload a previously exported JSON file to restore your board. This will replace all current data.
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={handleImportClick}
            className="btn-primary"
          >
            Select File to Import
          </button>
        </div>

        {/* Reset Section */}
        <div className="card-base border-l-4 border-red-500 bg-red-50">
          <h2 className="text-lg font-bold text-gray-900 mb-2">🔄 Reset Board</h2>
          <p className="text-gray-600 mb-4">
            Clear all data and start fresh with default columns (To Do, Doing, Done). This action cannot be undone.
          </p>
          <button
            onClick={actions.resetBoard}
            className="btn-danger"
          >
            Reset All Data
          </button>
        </div>

        {/* About Section */}
        <div className="card-base bg-yellow-50">
          <h2 className="text-lg font-bold text-gray-900 mb-2">ℹ️ About</h2>
          <p className="text-gray-600 mb-2">
            <strong>Trello SaaS v1.0</strong>
          </p>
          <p className="text-gray-600 mb-2">
            A simple, 100% static task management app built with React + TypeScript.
          </p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>✓ All data stored locally in your browser (LocalStorage)</li>
            <li>✓ No backend or internet required</li>
            <li>✓ Export/Import for backup and transfer</li>
            <li>✓ Works offline</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
