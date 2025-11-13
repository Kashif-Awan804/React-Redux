import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, deleteTodo, toggleComplete } from './features/todoSlice';

export default function App() {
  const [input, setInput] = useState("");
  const todos = useSelector(state => state.todo.todo);
  const dispatch = useDispatch();

  const addTodoFn = () => {
    if (!input.trim()) return;
    dispatch(addTodo({ task: input }));
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex justify-center items-start py-12 px-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-2 tracking-tight">Todo App</h1>
          <p className="text-gray-600 text-lg">Stay organized, stay productive</p>
        </div>

        {/* Input Section */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTodoFn()}
            placeholder="Add a new task..."
            className="flex-1 p-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          <button
            onClick={addTodoFn}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 active:scale-95 transition transform shadow-lg"
          >
            Add
          </button>
        </div>

        {/* Todos List */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden divide-y divide-gray-200">
          {todos.length === 0 ? (
            <p className="text-center text-gray-400 py-12">No tasks yet. Add one to get started!</p>
          ) : (
            <ul>
              {todos.map((todo, index) => (
                <li
                  key={todo.id}
                  className="flex justify-between items-center p-5 hover:bg-gray-50 transition-all duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => dispatch(toggleComplete(todo.id))}
                      className="w-6 h-6 accent-indigo-600 cursor-pointer"
                    />
                    <span className={`text-lg ${todo.completed ? "line-through text-gray-400" : "text-gray-900"} transition-all`}>
                      {todo.task}
                    </span>
                  </div>

                  <button
                    onClick={() => dispatch(deleteTodo(todo.id))}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition transform active:scale-95"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
