import { useReducer, useEffect, useCallback } from 'react'
import { boardReducer, getInitialBoard } from '../utils/boardReducer'
import { storageService } from '../services/storage'

export const useBoardState = () => {
  const [board, dispatch] = useReducer(boardReducer, getInitialBoard(), state => {
    const stored = storageService.getBoard()
    return stored || state
  })

  // Persist board to localStorage whenever it changes
  useEffect(() => {
    storageService.saveBoard(board)
  }, [board])

  const addColumn = useCallback((title: string) => {
    dispatch({
      type: 'ADD_COLUMN',
      payload: { title },
    })
  }, [])

  const updateColumn = useCallback((columnId: string, title: string) => {
    dispatch({
      type: 'UPDATE_COLUMN',
      payload: { columnId, title },
    })
  }, [])

  const deleteColumn = useCallback((columnId: string) => {
    dispatch({
      type: 'DELETE_COLUMN',
      payload: { columnId },
    })
  }, [])

  const reorderColumns = useCallback((columnOrder: string[]) => {
    dispatch({
      type: 'REORDER_COLUMNS',
      payload: columnOrder,
    })
  }, [])

  const addTask = useCallback(
    (columnId: string, title: string, description: string = '') => {
      const taskId = `task_${Date.now()}`
      const now = Date.now()

      dispatch({
        type: 'ADD_TASK',
        payload: {
          columnId,
          task: {
            id: taskId,
            title,
            description,
            columnId,
            createdAt: now,
            updatedAt: now,
          },
        },
      })

      return taskId
    },
    []
  )

  const updateTask = useCallback((taskId: string, title: string, description: string) => {
    const task = board.tasks[taskId]
    if (task) {
      dispatch({
        type: 'UPDATE_TASK',
        payload: {
          ...task,
          title,
          description,
          updatedAt: Date.now(),
        },
      })
    }
  }, [board.tasks])

  const deleteTask = useCallback((taskId: string) => {
    dispatch({
      type: 'DELETE_TASK',
      payload: { taskId },
    })
  }, [])

  const moveTask = useCallback((taskId: string, columnId: string) => {
    dispatch({
      type: 'MOVE_TASK',
      payload: { taskId, columnId },
    })
  }, [])

  const resetBoard = useCallback(() => {
    if (window.confirm('Are you sure? This will reset all data.')) {
      dispatch({ type: 'RESET_BOARD' })
      storageService.clearBoard()
    }
  }, [])

  const exportBoard = useCallback(() => {
    const json = storageService.exportBoard(board)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `trello-export-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [board])

  const importBoard = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = e => {
      try {
        const json = e.target?.result as string
        const imported = storageService.importBoard(json)
        if (imported) {
          if (window.confirm('This will replace all current data. Continue?')) {
            dispatch({
              type: 'INIT_BOARD',
              payload: imported,
            })
          }
        } else {
          alert('Invalid board file')
        }
      } catch (error) {
        alert('Failed to import board: ' + String(error))
      }
    }
    reader.readAsText(file)
  }, [])

  return {
    board,
    actions: {
      addColumn,
      updateColumn,
      deleteColumn,
      reorderColumns,
      addTask,
      updateTask,
      deleteTask,
      moveTask,
      resetBoard,
      exportBoard,
      importBoard,
    },
  }
}
