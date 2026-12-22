import type { Todo, TodoUpdate } from '../../type'

export const ACTIONS = {
  CREATE: 'CREATE',
  TOGGLE: 'TOGGLE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
} as const

export type TodoAction =
  | { type: 'CREATE'; todo: Todo }
  | { type: 'TOGGLE'; id: number }
  | { type: 'UPDATE'; targetId: number; updates: TodoUpdate }
  | { type: 'DELETE'; id: number }
