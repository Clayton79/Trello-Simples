import { BoardState, BoardAction, Column } from '../types'

export const getInitialBoard = (): BoardState => ({
  columns: {
    col1: {
      id: 'col1',
      title: 'To Do',
      taskIds: [],
    },
    col2: {
      id: 'col2',
      title: 'Doing',
      taskIds: [],
    },
    col3: {
      id: 'col3',
      title: 'Done',
      taskIds: [],
    },
  },
  tasks: {},
  columnOrder: ['col1', 'col2', 'col3'],
  schemaVersion: 1,
})

export const boardReducer = (state: BoardState, action: BoardAction): BoardState => {
  switch (action.type) {
    case 'INIT_BOARD':
      return action.payload

    case 'ADD_COLUMN': {
      const newColumnId = `col_${Date.now()}`
      const newColumn: Column = {
        id: newColumnId,
        title: action.payload.title,
        taskIds: [],
      }
      return {
        ...state,
        columns: {
          ...state.columns,
          [newColumnId]: newColumn,
        },
        columnOrder: [...state.columnOrder, newColumnId],
      }
    }

    case 'UPDATE_COLUMN': {
      const { columnId, title } = action.payload
      return {
        ...state,
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            title,
          },
        },
      }
    }

    case 'DELETE_COLUMN': {
      const { columnId } = action.payload
      const column = state.columns[columnId]
      if (!column) return state

      const newColumns = { ...state.columns }
      delete newColumns[columnId]

      const newTasks = { ...state.tasks }
      column.taskIds.forEach(taskId => {
        delete newTasks[taskId]
      })

      return {
        ...state,
        columns: newColumns,
        tasks: newTasks,
        columnOrder: state.columnOrder.filter(id => id !== columnId),
      }
    }

    case 'REORDER_COLUMNS':
      return {
        ...state,
        columnOrder: action.payload,
      }

    case 'ADD_TASK': {
      const { columnId, task } = action.payload
      const column = state.columns[columnId]
      if (!column) return state

      return {
        ...state,
        tasks: {
          ...state.tasks,
          [task.id]: task,
        },
        columns: {
          ...state.columns,
          [columnId]: {
            ...column,
            taskIds: [...column.taskIds, task.id],
          },
        },
      }
    }

    case 'UPDATE_TASK': {
      const task = action.payload
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [task.id]: task,
        },
      }
    }

    case 'DELETE_TASK': {
      const { taskId } = action.payload
      const task = state.tasks[taskId]
      if (!task) return state

      const column = state.columns[task.columnId]
      if (!column) return state

      const newTasks = { ...state.tasks }
      delete newTasks[taskId]

      return {
        ...state,
        tasks: newTasks,
        columns: {
          ...state.columns,
          [task.columnId]: {
            ...column,
            taskIds: column.taskIds.filter(id => id !== taskId),
          },
        },
      }
    }

    case 'MOVE_TASK': {
      const { taskId, columnId: newColumnId } = action.payload
      const task = state.tasks[taskId]
      if (!task) return state

      const oldColumn = state.columns[task.columnId]
      const newColumn = state.columns[newColumnId]
      if (!oldColumn || !newColumn) return state

      return {
        ...state,
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...task,
            columnId: newColumnId,
            updatedAt: Date.now(),
          },
        },
        columns: {
          ...state.columns,
          [task.columnId]: {
            ...oldColumn,
            taskIds: oldColumn.taskIds.filter(id => id !== taskId),
          },
          [newColumnId]: {
            ...newColumn,
            taskIds: [...newColumn.taskIds, taskId],
          },
        },
      }
    }

    case 'RESET_BOARD':
      return getInitialBoard()

    default:
      return state
  }
}
