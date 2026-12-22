import { useState, type ChangeEvent } from 'react'
import { useTodoStore } from '../context/todo/TodoContext'
import TodoItem from './TodoItem'
import './TodoList.css'

const TodoList = () => {
    const { todos } = useTodoStore()
    const [search, setSearch] = useState('')
    const onChangeSearch = (e: ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value)

    }

    const filteredData = () => {
        if (search == '') {
            return todos;
        }

        return todos.filter((todo) =>
            todo.content
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    }
    const filteredTodos= filteredData()
    return (
        <div className='TodoList'>
            <h4>달리기 기록 </h4>
            <input type="text"
                value={search}
                onChange={onChangeSearch}
                placeholder='검색어를 입력하세요' />
            <div className="todos-wrapper">
                {filteredTodos.map((todo) => (
                    <TodoItem key={todo.id} {...todo} />
                ))}
            </div>
        </div>
    )
}

export default TodoList