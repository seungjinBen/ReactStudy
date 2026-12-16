import { Navigate, useOutletContext } from "react-router-dom";
import { useLikedVideos } from "../hooks/useLikes";
import { useUser } from "../context/UserContext";
import type { LayoutContext } from "@/AppYoutube";

export default function MyPage() {
  const { user } = useUser();
  const { data: videos, isLoading } = useLikedVideos();
  const { selectVideo } = useOutletContext<LayoutContext>();

  if (!user) return <Navigate to="/" replace />;
  if (isLoading) return <p className="p-6">로딩 중...</p>;

  return (
    <div className="px-6 py-6">
      <h2 className="mb-4 text-lg font-bold">
        {user.name}님이 좋아요한 영상 ({videos?.length ?? 0})
      </h2>

      {videos?.length === 0 ? (
        <p className="text-gray-500">아직 좋아요한 영상이 없어요.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {videos?.map((v) => (
            <li
              key={v.videoId}
              onClick={() => selectVideo(v.videoId)}
              className="flex flex-col gap-3 cursor-pointer"
            >
              <img
                src={v.thumbnail}
                alt={v.title}
                className="w-full rounded-xl object-cover"
              />
              <div>
                <h3 className="font-semibold line-clamp-2">{v.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{v.channelTitle}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
