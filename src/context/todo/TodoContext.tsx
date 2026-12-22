import { createContext, useContext, useEffect, useReducer, useRef, type ReactNode } from 'react'
import type { Todo } from '../../type'
import { mockData } from './mockData'
import { todoReducer } from './reducer'
import { loadTodos, saveTodos } from './storage'
import { createTodoActions, type TodoActions } from './useTodoActions'

type TodoStore = { todos: Todo[] } & TodoActions

const TodoContext = createContext<TodoStore | null>(null)

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  // 처음 렌더링할 때 저장된 기록을 불러옵니다
  const [todos, dispatch] = useReducer(todoReducer, null, () => loadTodos() ?? mockData)
  const idRef = useRef(todos.reduce((max, t) => Math.max(max, t.id), -1) + 1)

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const actions = createTodoActions(dispatch, idRef)

  return (
    <TodoContext.Provider value={{ todos, ...actions }}>
      {children}
    </TodoContext.Provider>
  )
}

export const useTodoStore = () => {
  const v = useContext(TodoContext)
  if (!v) throw new Error('useTodoStore must be used within TodoProvider')
  return v
}
