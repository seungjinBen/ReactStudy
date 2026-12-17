import { useRef } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import type { Video } from "../types";

type Props = {
  videos: Video[];
  onSelect: (id: string) => void;
};

export default function NextMusic({ videos, onSelect }: Props) {
  const listRef = useRef<HTMLUListElement>(null);

  // 화살표: 보이는 폭의 80%만큼 이동
  const scroll = (dir: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth * 0.8 * dir, behavior: "smooth" });
  };

  return (
    <section className="w-full max-w-4xl mx-auto">
      <h3 className="mb-2 text-xl text-white/90 font-bold">Next Music</h3>

      <div className="group/chart relative">
        <ul
          ref={listRef}
          className="flex gap-4 overflow-x-auto pt-4 pb-2 snap-x snap-mandatory
                     [scrollbar-width:none]"
        >
          {videos.map((video, i) => {
            return (
              <li
                key={video.id}
                onClick={() => onSelect(video.id)}
                className="flex items-end shrink-0 snap-start cursor-pointer
                           transition-transform duration-300 hover:-translate-y-2"
              >
                {/* 순위 숫자 */}
                <span
                  className="relative z-10 -mr-6 text-5xl font-black leading-[0.8]
                             text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.7)]
                             [paint-order:stroke_fill]"
                >
                  {i + 1}
                </span>

                {/* 앨범 커버 */}
                <img
                  src={video.snippet.thumbnails.medium.url}
                  alt={video.snippet.title}
                  className="w-36 aspect-[3/4] object-cover rounded-lg shadow-lg"
                />
              </li>
            );
          })}
        </ul>

        {/* 좌우 화살표 (마우스 올릴 때만 보임) */}
        <button
          type="button"
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center
                     size-9 rounded-full bg-black/60 text-white opacity-0
                     group-hover/chart:opacity-100 transition-opacity"
        >
          <IoChevronBack />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center
                     size-9 rounded-full bg-black/60 text-white opacity-0
                     group-hover/chart:opacity-100 transition-opacity"
        >
          <IoChevronForward />
        </button>
      </div>
    </section>
  );
}
