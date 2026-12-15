import { useQuery } from "@tanstack/react-query";
import { getChannel, getVideo, getVideos } from "../api/youtube";

// 목록용
export function useVideos(keyword?: string) {
  return useQuery({
    queryKey: ["videos", keyword],
    queryFn: () => getVideos(keyword),
  });
}

//상세용
export function useVideo(videoId: string) {
  return useQuery({
    queryKey: ["video", videoId],
    queryFn: () => getVideo(videoId),
  });
}

//채널용
export function useChannel(channelId?: string) {
  return useQuery({
    queryKey: ["channel", channelId],
    queryFn: () => getChannel(channelId!),
    enabled: !!channelId, // channelId가 있을 때만 실행
  });
}
