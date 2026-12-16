import { useState } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle, FaHeart } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { useUser } from "../context/UserContext";
import UserList from "./UserList";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useUser();

  return (
    <>
      {user ? (
        <div className="flex items-center gap-2">
          <Link
            to="/me"
            className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-full
                     text-red-500 font-medium hover:bg-red-50 transition-colors"
          >
            <FaHeart className="text-lg" />
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-full
                     text-gray-600 font-medium hover:bg-gray-100 hover:text-red-600 transition-colors"
          >
            <FiLogOut className="text-lg" />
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
    </>
  );
}
