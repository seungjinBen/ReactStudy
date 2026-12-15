import { useParams } from "react-router-dom";
import { useVideo } from "./hooks/useVideo";

import ChannelCard from "./ChannelCard"; // 추가
import LikeButton from "./LikeButton";

export default function MoreVideo() {
  const { videoId = "" } = useParams();
  const { data: video, isLoading, isError } = useVideo(videoId);

  if (isLoading) return <p>로딩 중...</p>;
  if (isError) return <p>에러</p>;
  if (!video) return <p>영상을 찾을 수 없어요</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={video.snippet.title}
        className="w-full aspect-video rounded-xl"
        allowFullScreen
      />
      <h1 className="mt-4 text-xl font-bold">{video.snippet.title}</h1>
      <div className="mt-3">
        <LikeButton video={video} />
      </div>
      <ChannelCard channelId={video.snippet.channelId} />
      <p className="mt-4 p-4 rounded-xl bg-gray-100 text-sm whitespace-pre-wrap">
        {video.snippet.description}
      </p>
    </div>
  );
}
