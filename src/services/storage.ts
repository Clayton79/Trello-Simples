import { BoardState } from '../types'

const STORAGE_KEY = 'trello_saas_board'
const SCHEMA_VERSION = 1

export const storageService = {
  getBoard: (): BoardState | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return null
      
      const parsed = JSON.parse(data) as BoardState
      
      // Simple schema validation and migration
      if (!parsed.schemaVersion || parsed.schemaVersion < SCHEMA_VERSION) {
        console.log('Migrating storage schema')
        parsed.schemaVersion = SCHEMA_VERSION
      }
      
      return parsed
    } catch (error) {
      console.error('Failed to load board from storage:', error)
      return null
    }
  },

  saveBoard: (board: BoardState): void => {
    try {
      const data: BoardState = {
        ...board,
        schemaVersion: SCHEMA_VERSION,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Failed to save board to storage:', error)
    }
  },

  exportBoard: (board: BoardState): string => {
    try {
      const data: BoardState = {
        ...board,
        schemaVersion: SCHEMA_VERSION,
      }
      return JSON.stringify(data, null, 2)
    } catch (error) {
      console.error('Failed to export board:', error)
      return '{}'
    }
  },

  importBoard: (jsonString: string): BoardState | null => {
    try {
      const data = JSON.parse(jsonString)
      
      // Basic validation
      if (!data.columns || !data.tasks || !Array.isArray(data.columnOrder)) {
        throw new Error('Invalid board schema')
      }
      
      // Ensure schema version
      data.schemaVersion = SCHEMA_VERSION
      
      return data as BoardState
    } catch (error) {
      console.error('Failed to import board:', error)
      return null
    }
  },

  clearBoard: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Failed to clear storage:', error)
    }
  },
}
