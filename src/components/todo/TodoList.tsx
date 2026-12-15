import { useAtomValue, useSetAtom } from "jotai";
import { todosAtom, filteredTodosAtom } from "./atoms";

export default function TodoList() {
  const setTodos = useSetAtom(todosAtom);
  const filteredTodos = useAtomValue(filteredTodosAtom);

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };
  if (filteredTodos.length === 0) {
    return <p className="p-4 text-center text-gray-500">할 일이 없어요</p>;
  }
  return (
    <ul>
      {filteredTodos.map((todo) => (
        <li key={todo.id} className="flex gap-2 items-center px-4 py-2">
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => handleToggle(todo.id)}
          />
          <span className={todo.done ? "line-through text-gray-500" : ""}>
            {todo.text}
          </span>
          <button
            onClick={() => handleDelete(todo.id)}
            className="ml-auto px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
          >
            delete
          </button>
        </li>
      ))}
    </ul>
  );
}
