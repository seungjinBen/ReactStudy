import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useIsLiked, useToggleLike } from "../hooks/useLikes";
import { useUser } from "../context/UserContext";
import type { Video } from "../types";

type Props = { video: Video; compact?: boolean };

export default function LikeButton({ video, compact = false }: Props) {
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
  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        aria-label={liked ? "좋아요 취소" : "좋아요"}
        className="shrink-0 flex items-center justify-center size-10 rounded-full text-2xl
                   transition hover:bg-white/10 active:scale-90 disabled:opacity-50"
      >
        {liked ? (
          <FaHeart className="text-red-500" />
        ) : (
          <FaRegHeart className="text-white/80" />
        )}
      </button>
    );
  }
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
