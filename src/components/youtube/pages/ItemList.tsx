import { useVideos } from "../hooks/useVideo";
import { useParams, useOutletContext } from "react-router-dom";
import type { LayoutContext } from "@/AppYoutube";
import { formatAgo, formatDuration } from "@/lib/utils";

export default function ItemList() {
  const { keyword } = useParams();
  const { data, isLoading, isError } = useVideos(keyword);
  const { selectVideo } = useOutletContext<LayoutContext>();

  if (isLoading) return <p>로딩 중...</p>;
  if (isError) return <p>에러</p>;

  return (
    <div className="px-6 py-6">
      {keyword && (
        <h2 className="mb-4 text-lg font-bold">"{keyword}" 검색 결과</h2>
      )}
      <ul className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data?.map((video) => (
          <li
            key={video.id}
            onClick={() => selectVideo(video.id)}
            className="group relative isolate flex flex-col gap-3 cursor-pointer
           before:absolute before:-inset-2 before:-z-10 before:rounded-2xl
           before:bg-black/10 before:opacity-0 before:transition-opacity
           hover:before:opacity-100"
          >
            <div className="relative">
              <img
                src={video.snippet.thumbnails.medium.url}
                alt={video.snippet.title}
                className="w-full object-cover rounded-xl"
              />
              {video.contentDetails?.duration && (
                <span
                  className="absolute bottom-1.5 right-1.5 px-1 py-0.5 rounded
                     bg-black/80 text-white text-xs font-semibold"
                >
                  {formatDuration(video.contentDetails.duration)}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-semibold line-clamp-2">
                {video.snippet.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {video.snippet.channelTitle}
              </p>
              <p className="text-sm text-gray-500">
                {formatAgo(video.snippet.publishedAt)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
