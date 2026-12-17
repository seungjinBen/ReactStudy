import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { IoSearch } from "react-icons/io5";

type Props = {
  onOpen?: () => void; // 입력창 누르면
  onSearch?: () => void; // 검색 실행시
};

export default function SearchBar({ onOpen, onSearch }: Props) {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim()) navigate(`/videos/${text.trim()}`);
    onSearch?.();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 max-w-xl">
      <input
        value={text}
        placeholder="노래 신청하기"
        onFocus={onOpen} // 클릭하거나 Tab으로 들어오면 호출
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
