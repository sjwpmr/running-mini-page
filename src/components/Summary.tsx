import { useTodoStore } from '../context/todo/TodoContext'

// 기록 내용에서 거리 추출
const getDistance = (content: string): number => {
  const match = content.match(/(\d+(?:\.\d+)?)\s*km/i)
  return match ? Number(match[1]) : 0
}

const Summary = () => {
  const { todos } = useTodoStore()
  const totalDistance = todos.reduce((total, todo) => total + getDistance(todo.content), 0)

  return (
    <section className="summary-section">
      <h3>달리기 기록</h3>

      <div className="summary-grid">
        <div className="summary-card">
          <span>총 km</span>
          <strong>{totalDistance.toLocaleString()}<small> KM</small></strong>
        </div>

        <div className="summary-card">
          <span>기록한 횟수</span>
          <strong>{todos.length}<small> 회</small></strong>
        </div>
      </div>
    </section>
  )
}

export default Summary
