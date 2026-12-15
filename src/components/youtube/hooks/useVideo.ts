import { useQuery } from "@tanstack/react-query";
import { youtubeApi } from "../api";

// 목록용
export function useVideos(keyword?: string) {
  return useQuery({
    queryKey: ["videos", keyword],
    queryFn: () => youtubeApi.getVideos(keyword),
  });
}

//상세용
export function useVideo(videoId: string) {
  return useQuery({
    queryKey: ["video", videoId],
    queryFn: () => youtubeApi.getVideo(videoId),
  });
}

//채널용
export function useChannel(channelId?: string) {
  return useQuery({
    queryKey: ["channel", channelId],
    queryFn: () => youtubeApi.getChannel(channelId!),
    enabled: !!channelId, // channelId가 있을 때만 실행
    staleTime: 1000 * 60 * 30, // 30분
  });
}
