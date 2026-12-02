
import React, { useEffect, useRef, useState } from 'react'
import './TodoEditor.css'
import { useTodoStore } from '../context/todo/TodoContext'

const TodoEditor = () => {
  const { createTodo } = useTodoStore()
  const [content, setContent] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const onSubmit = () => {
    if (!content.trim()) {
      inputRef.current?.focus()
      return
    }

    createTodo(content)
    setContent('')
    inputRef.current?.focus()
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSubmit()
    }
  }

  return (
    <div className="TodoEditor">
      <input
        type="text"
        ref={inputRef}
        value={content}
        onKeyDown={onKeyDown}
        onChange={(e) => setContent(e.target.value)}
        placeholder="km로 입력해주세요..."
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default TodoEditor
