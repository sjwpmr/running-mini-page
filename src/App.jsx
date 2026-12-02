import Header from "./components/Header";
import TodoEditor from "./components/TodoEditor";
import TodoList from "./components/TodoList";
import { TodoProvider } from "./context/todo/TodoContext";
import "./App.css";

function App() {
  return (
    <TodoProvider>
      <div className="App">
        <Header />
        <TodoEditor />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default App;