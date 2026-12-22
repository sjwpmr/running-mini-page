import Header from './components/Header'
import Summary from './components/Summary'
import TodoEditor from './components/TodoEditor'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  return (
    <div className="App">
      <Header />
      <Summary />
      <section className="editor-section">
        <h3>새 기록</h3>
        <TodoEditor />
      </section>
      <TodoList />
    </div>
  )
}

export default App
