import "./App.css";
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import useLocalStorage from "./hooks/useLocalStorage";
import "./styles.css";


function App() {


  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("ALL");

  const addTodo = (text) => {
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false }
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText } : t
      )
    );
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "COMPLETED") return t.completed;
    if (filter === "PENDING") return !t.completed;
    return true;
  });



  return (
    <>

    <div className="container">
      <h1>To-Do App</h1>

      <TodoForm addTodo={addTodo} />
      <TodoFilter filter={filter} setFilter={setFilter} />

      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        editTodo={editTodo}
      />
    </div>


    </>
  );
}

export default App;