import { useState } from "react";
import { FaPlus, FaCheck } from "react-icons/fa";
import { useVideos } from "../hooks/useVideo";
import type { Video } from "../types";

type Props = {
  onAdd?: (video: Video) => void; // 추가하기를 눌렀을 때 (다음 단계에서 연결)
};

export default function Recommend({ onAdd }: Props) {
  const { data = [], isLoading } = useVideos("추천");
  const [added, setAdded] = useState<string[]>([]); // 추가한 곡 id 목록

  const handleAdd = (video: Video) => {
    if (added.includes(video.id)) return; // 중복 추가 방지
    setAdded((prev) => [...prev, video.id]);
    onAdd?.(video);
  };

  return (
    <section>
      <h3 className="mb-3 px-1 text-lg font-bold">추천곡</h3>

      {isLoading && (
        <p className="px-1 text-sm text-white/60">불러오는 중...</p>
      )}

      <ul className="flex flex-col gap-1">
        {data.map((video) => {
          const isAdded = added.includes(video.id);
          const artist = video.snippet.channelTitle.replace(/ - Topic$/, "");

          return (
            <li
              key={video.id}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              {/* 썸네일: 정사각형 + 둥근 모서리 */}
              <img
                src={video.snippet.thumbnails.medium.url}
                alt=""
                className="size-12 shrink-0 rounded-lg object-cover"
              />

              {/* 제목 + 가수 */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-semibold truncate"
                  title={video.snippet.title}
                >
                  {video.snippet.title}
                </p>
                <p className="mt-0.5 text-xs text-white/60 truncate">
                  {artist}
                </p>
              </div>

              {/* 추가하기 버튼 */}
              <button
                type="button"
                onClick={() => handleAdd(video)}
                disabled={isAdded}
                className={`flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-full
                            text-xs font-semibold transition-colors
                            ${
                              isAdded
                                ? "bg-white/10 text-white/50 cursor-default"
                                : "bg-white text-gray-900 hover:bg-white/80"
                            }`}
              >
                {isAdded ? <FaCheck /> : <FaPlus />}
                {isAdded ? "추가됨" : "추가하기"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
