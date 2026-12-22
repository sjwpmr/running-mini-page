import { useRef, useState, type KeyboardEvent, type ChangeEvent } from 'react'
import { useTodoStore } from '../context/todo/TodoContext'
import './TodoEditor.css'
const TodoEditor = () => {
  const { createTodo } = useTodoStore()
  const [content, setContent]=useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const onChangeContent=(e: ChangeEvent<HTMLInputElement>)=>{
    setContent(e.target.value)
  }

  const onKeyDown=(e: KeyboardEvent<HTMLInputElement>)=>{
    if(e.key === 'Enter' && !e.nativeEvent.isComposing){
      onSubmit()
    }

  }

  const onSubmit=()=>{
    if(content.trim() === ''){
      inputRef.current?.focus()
      return
    }
    createTodo(content)
    setContent('')
  }
  return (
    <div className='TodoEditor'>
        <input 
        type="text" 
        ref={inputRef}
        value={content}
        onKeyDown={onKeyDown}
        onChange={onChangeContent}
        placeholder='새로운 기록...km로 기록하세요'/>
        <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default TodoEditor