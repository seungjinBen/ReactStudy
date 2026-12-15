import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function HeaderBar() {
  const [text, setText] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim() !== "") {
      navigate(`/videos/${text.trim()}`);
    }
  };
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-3 bg-white">
      <Link to="/">
        <span className="text-xl font-bold">YOUTUBE</span>
      </Link>
      <form onSubmit={handleSubmit} className="flex flex-1 max-w-xl">
        <input
          value={text}
          placeholder="검색"
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-l-full outline-none focus:border-blue-500"
        />
        <button className="px-5 border border-l-0 border-gray-300 rounded-r-full bg-gray-50 hover:bg-gray-100">
          🔍
        </button>
      </form>
    </header>
  );
}
