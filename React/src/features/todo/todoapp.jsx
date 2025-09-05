import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setTodos, addList, deleteList } from "./todoSlice";

function TodoApp() {
  const [input, setInput] = useState("");
  const todos = useSelector((state) => state.todoLists);
  const dispatch = useDispatch();

  // Load todos from backend on mount
  useEffect(() => {
    fetch("http://localhost:5000/todos")
      .then(res => res.json())
      .then(data => dispatch(setTodos(data)))
      .catch(console.error);
  }, [dispatch]);

  // Add new todo (send to backend, then update redux)
  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed })
    })
      .then(res => res.json())
      .then(newTodo => {
        dispatch(addList(newTodo)); // server-created todo
        setInput("");
      })
      .catch(console.error);
  };

  // Delete todo (backend + redux)
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/todos/${id}`, { method: "DELETE" })
      .then(() => dispatch(deleteList(id)))
      .catch(console.error);
  };

  return (
    <div>
      <h1>Todo App ({todos.length})</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}{" "}
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
