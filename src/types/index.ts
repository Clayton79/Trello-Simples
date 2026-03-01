// Types for the Board application

export interface Task {
  id: string
  title: string
  description: string
  columnId: string
  createdAt: number
  updatedAt: number
}

export interface Column {
  id: string
  title: string
  taskIds: string[]
}

export interface BoardState {
  columns: Record<string, Column>
  tasks: Record<string, Task>
  columnOrder: string[]
  schemaVersion: number
}

export type BoardAction =
  | { type: 'INIT_BOARD'; payload: BoardState }
  | { type: 'ADD_COLUMN'; payload: { title: string } }
  | { type: 'UPDATE_COLUMN'; payload: { columnId: string; title: string } }
  | { type: 'DELETE_COLUMN'; payload: { columnId: string } }
  | { type: 'REORDER_COLUMNS'; payload: string[] }
  | { type: 'ADD_TASK'; payload: { columnId: string; task: Task } }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: { taskId: string } }
  | { type: 'MOVE_TASK'; payload: { taskId: string; columnId: string } }
  | { type: 'RESET_BOARD' }
