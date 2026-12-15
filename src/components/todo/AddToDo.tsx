import React from "react";
import { useSetAtom } from "jotai";
import { todosAtom } from "./atoms";

export default function AddToDo() {
  const [text, setText] = React.useState("");
  const setTodos = useSetAtom(todosAtom);

  const handleAdd = (text: string) => {
    setTodos((prev) => {
      const id = Math.max(0, ...prev.map((t) => t.id)) + 1; // 지금 목록에서 가장 큰 id + 1
      return [...prev, { id, text, done: false }];
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim() !== "") {
      handleAdd(text.trim());
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex px-3 py-4 bg-[#1a1d33]">
      <input
        type="text"
        placeholder="Add to do"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 px-3 py-2 rounded-l-md bg-white text-lg text-gray-800 outline-hidden"
      />
      <button
        type="submit"
        className="px-6 rounded-r-md bg-orange-500 text-lg font-bold text-white cursor-pointer hover:bg-orange-600"
      >
        Add
      </button>
    </form>
  );
}
