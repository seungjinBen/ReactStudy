import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5";

export default function SearchBar() {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim()) navigate(`/videos/${text.trim()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 max-w-xl">
      <input
        value={text}
        placeholder="검색"
        onChange={(e) => setText(e.target.value)}
        className="flex-1 h-10 px-4 border border-gray-300 rounded-l-full outline-none
               focus:border-blue-500 focus:shadow-inner"
      />
      <button
        type="submit"
        className="flex items-center justify-center w-16 h-10 border border-l-0 border-gray-300
               rounded-r-full bg-gray-50 hover:bg-gray-200 transition-colors"
      >
        <IoSearch className="text-xl text-gray-700" />
      </button>
    </form>
  );
}
