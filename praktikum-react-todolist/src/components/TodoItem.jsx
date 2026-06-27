function TodoItem({ todo, deleteTodo, toggleTodo, editTodo }) {
  return (
    <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-4 mb-3 hover:shadow-md transition">

      <div className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="w-5 h-5 accent-blue-600 cursor-pointer"
        />

        <span
          className={`text-lg ${
            todo.completed
              ? "line-through text-gray-400"
              : "text-gray-700"
          }`}
        >
          {todo.text}
        </span>

      </div>

      <div className="flex gap-2">

        <button
          onClick={() => editTodo(todo.id)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg transition"
        >
          Edit
        </button>

        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
        >
          Hapus
        </button>

      </div>
    </div>
  );
}

export default TodoItem;