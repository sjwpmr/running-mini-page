
import Header from "./components/Header";
import TodoEditor from "./components/TodoEditor";
import TodoList from "./components/TodoList";
import { TodoProvider, useTodoStore } from "./context/todo/TodoContext";
import "./App.css";

function RunningDashboard() {
  const { todos } = useTodoStore();

  const getDistance = (content) => {
    const match = content.match(/(\d+(?:\.\d+)?)\s*km/i);
    return match ? Number(match[1]) : 0;
  };

  const totalDistance = todos.reduce(
    (total, todo) => total + getDistance(todo.content),
    0
  );

  return (
    <div className="App">
      <Header />

      <section className="summary-section">
        <h3>RUNNING SUMMARY</h3>

        <div className="summary-grid">
          <div className="summary-card">
            <span>TOTAL DISTANCE</span>
            <strong>
              {totalDistance.toLocaleString()} <small>KM</small>
            </strong>
          </div>

          <div className="summary-card">
            <span>TOTAL RECORDS</span>
            <strong>
              {todos.length} <small>회</small>
            </strong>
          </div>
        </div>
      </section>

      <TodoEditor />
      <TodoList />
    </div>
  );
}

function App() {
  return (
    <TodoProvider>
      <RunningDashboard />
    </TodoProvider>
  );
}

export default App;
