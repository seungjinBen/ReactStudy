import React from "react";

export default function Profile() {
  return (
    <div className="relative w-30 h-30">
      <img
        className="w-15 h-15 bg-gray-300 rounded-full"
        src="https://th.bing.com/th/id/OIP.PhfoT68Xo_dVH5LgsOKBbgHaHa?w=189&h=188&c=7&r=0&o=7&pid=1.7&rm=3"
        alt="avatar"
      ></img>
      <span className="absolute left-[40%] top-[5%] bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
        new
      </span>
      <h1>byeon</h1>
      <h2>개발자</h2>
    </div>
  );
}
