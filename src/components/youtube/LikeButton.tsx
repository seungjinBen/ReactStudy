import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useIsLiked, useToggleLike } from "./hooks/useLikes";
import { useUser } from "./context/UserContext";
import type { Video } from "./types";

export default function LikeButton({ video }: { video: Video }) {
  const { user } = useUser();
  const { data: liked = false } = useIsLiked(video.id);
  const { mutate, isPending } = useToggleLike(video);

  const handleClick = () => {
    if (!user) {
      alert("로그인 후 이용해 주세요");
      return;
    }
    mutate(liked);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors
        disabled:opacity-50
        ${liked ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-gray-100 hover:bg-gray-200"}`}
    >
      {liked ? (
        <FaHeart className="text-lg" />
      ) : (
        <FaRegHeart className="text-lg" />
      )}
      {liked ? "좋아요 취소" : "좋아요"}
    </button>
  );
}
