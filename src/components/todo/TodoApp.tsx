import AddToDo from "./AddToDo";
import TodoHeader from "./TodoHeader";
import { useAtomValue } from "jotai";
import { darkAtom } from "./atoms";
import TodoList from "./TodoList";

export default function TodoApp() {
  const dark = useAtomValue(darkAtom);

  // const nextId = React.useRef(Math.max(0, ...todos.map((t) => t.id)) + 1);

  return (
    <div className="flex h-screen items-center justify-center">
      <div
        className={`flex flex-col w-100 h-100 rounded-md ${dark ? "bg-gray-800 text-white" : "bg-blue-400"}`}
      >
        <header className="flex justify-between p-4 border-b">
          <TodoHeader />
        </header>
        <main className="flex-1 flex flex-col overflow-auto">
          <TodoList />
        </main>
        <footer className="border-t">
          <AddToDo />
        </footer>
      </div>
    </div>
  );
}
