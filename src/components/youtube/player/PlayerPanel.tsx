import LikeButton from "../video/LikeButton";
import { useVideo, useVideos } from "../hooks/useVideo";
import VideoPlayer from "./VideoPlayer";
import NextMusic from "./NextMusic";

type Props = {
  videoId: string | null;
  onSelect: (id: string) => void;
};

export default function PlayerPanel({ videoId, onSelect }: Props) {
  // 홈 목록 (ItemList와 같은 key → 캐시 재사용, 추가 호출 없음)
  const { data: videos = [] } = useVideos();
  const currentId = videoId ?? videos[0]?.id;

  // 현재 곡의 위치를 찾아서 그 뒤부터 자르기
  const index = videos.findIndex((v) => v.id === currentId);
  const upNext = [...videos.slice(index + 1), ...videos.slice(0, index)];

  if (!currentId) {
    return <p className="py-20 text-center text-gray-400">불러오는 중...</p>;
  }

  return (
    <>
      <div className="absolute inset-0 -z-10">
        <img
          key={currentId}
          src={`https://i.ytimg.com/vi/${currentId}/hqdefault.jpg`}
          alt=""
          className="size-full object-cover scale-125 blur-3xl animate-in fade-in duration-700"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>
      <div className="flex flex-col gap-10">
        <PlayerContent key={currentId} videoId={currentId} />
        <NextMusic videos={upNext} onSelect={onSelect} />
      </div>
    </>
  );
}

function PlayerContent({ videoId }: { videoId: string }) {
  const { data: video, isLoading, isError } = useVideo(videoId);

  if (isLoading)
    return <p className="py-20 text-center text-gray-400">불러오는 중...</p>;
  if (isError)
    return (
      <p className="py-20 text-center text-red-500">영상을 불러오지 못했어요</p>
    );
  if (!video)
    return (
      <p className="py-20 text-center text-gray-400">영상을 찾을 수 없어요</p>
    );

  const artist = video.snippet.channelTitle.replace(/ - Topic$/, "");

  return (
    <VideoPlayer videoId={video.id}>
      <div className="flex items-center gap-3 w-full max-w-sm mt-6">
        <div className="flex-1 min-w-0">
          <h2
            className="text-xl font-bold text-white truncate"
            title={video.snippet.title}
          >
            {video.snippet.title}
          </h2>
          <p className="mt-0.5 text-sm text-white/60 truncate">{artist}</p>
        </div>
        <LikeButton video={video} compact />
      </div>
    </VideoPlayer>
  );
}
