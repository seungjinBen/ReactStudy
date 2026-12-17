import { useVideos } from "../hooks/useVideo";
import { useParams, useOutletContext } from "react-router-dom";
import type { LayoutContext } from "@/AppYoutube";
import { formatDuration } from "@/lib/utils";
import { FaPlay } from "react-icons/fa";

export default function ItemList() {
  const { keyword } = useParams();
  const { data = [], isLoading, isError } = useVideos(keyword);
  const { selectVideo, currentId } = useOutletContext<LayoutContext>();

  if (isLoading) return <p>로딩 중...</p>;
  if (isError) return <p>에러</p>;

  const activeId = currentId ?? (keyword ? null : data[0]?.id);

  return (
    <div className="flex flex-col h-full pt-4">
      <ol className="flex-1 overflow-y-auto [scrollbar-width:thin]">
        {data.map((video, i) => {
          const active = video.id === activeId;
          return (
            <li
              key={video.id}
              onClick={() => selectVideo(video.id)}
              className={`grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 mx-3 px-4 py-3.5
              rounded-xl cursor-pointer transition-all duration-200
              ${
                active
                  ? "bg-black/20 text-white font-semibold"
                  : "text-white/40 hover:bg-white/10 hover:text-white"
              }`}
            >
              {/* 번호 / ▶ */}
              <span className="flex justify-center text-base tabular-nums">
                {active ? (
                  <FaPlay className="text-sm" />
                ) : (
                  <span className="opacity-60">{i + 1}</span>
                )}
              </span>

              {/* 제목 */}
              <div className="min-w-0">
                <p className="text-base truncate" title={video.snippet.title}>
                  {video.snippet.title}
                </p>
              </div>

              {/* 시간 */}
              <span className="text-base tabular-nums opacity-70">
                {video.contentDetails?.duration
                  ? formatDuration(video.contentDetails.duration)
                  : "-"}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
