import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Belajar React",
      completed: false,
    },
    {
      id: 2,
      text: "Mengerjakan Praktikum",
      completed: true,
    },
  ]);

  const [input, setInput] = useState("");

  useEffect(() => {
    const remaining = todos.filter((todo) => !todo.completed).length;
    document.title = `Todo (${remaining})`;
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const editTodo = (id) => {
    const newText = prompt("Edit Todo:");

    if (!newText || newText.trim() === "") return;

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center p-5">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-8">

        <Header />

        <div className="flex gap-3 mb-6">

          <input
            type="text"
            placeholder="Tambahkan aktivitas..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
            className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <button
            onClick={addTodo}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl transition"
          >
            Tambah
          </button>

        </div>

        <div className="bg-blue-50 rounded-xl p-4 mb-5 text-center">

          <span className="text-gray-700">
            Todo belum selesai :
          </span>

          <span className="ml-2 text-blue-600 font-bold text-xl">
            {todos.filter((todo) => !todo.completed).length}
          </span>

        </div>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />

      </div>
    </div>
  );
}

export default App;