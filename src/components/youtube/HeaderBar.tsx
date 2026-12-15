import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "./context/UserContext";
import UserList from "./UserList";
import { FaYoutube } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { RiLogoutCircleRFill } from "react-icons/ri";

export default function HeaderBar() {
  const [text, setText] = useState("");

  const [open, setOpen] = useState(false);
  const { user, logout } = useUser();

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim() !== "") {
      navigate(`/videos/${text.trim()}`);
    }
  };
  return (
    <header
      className="sticky top-0 z-10 flex items-center justify-between h-14 px-4
                   bg-white/95 backdrop-blur border-b border-gray-200"
    >
      <Link to="/" className="flex items-center gap-1 shrink-0">
        <FaYoutube className="text-4xl text-red-600" />
        <span className="text-xl font-bold tracking-tighter">YouTube</span>
      </Link>
      <form onSubmit={handleSubmit} className="flex flex-1 max-w-xl mx-4">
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
      {user ? (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Link to="/me">
              <span className="text-sm font-semibold">
                {user.name}님이 좋아요한 영상
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={logout}
            title="로그아웃"
            className="flex items-center justify-center size-9 rounded-full
               text-gray-500 hover:bg-gray-100 hover:text-red-500 transition-colors"
          >
            <RiLogoutCircleRFill className="text-xl" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-full
             text-blue-600 font-medium hover:bg-blue-50 transition-colors"
        >
          <FaUserCircle className="text-2xl" />
          <span className="text-sm">로그인</span>
        </button>
      )}
      {open && <UserList onClose={() => setOpen(false)} />}
    </header>
  );
}
