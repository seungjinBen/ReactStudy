import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useUser } from "../context/UserContext";
import { addLike, getLikedVideos, isLiked, removeLike } from "../api/likes";
import type { Video } from "../types";

// 해당 영상에 좋아요 눌렀는지
export function useIsLiked(videoId: string) {
  const { user } = useUser();
  return useQuery({
    queryKey: ["likes", user?.id, videoId],
    queryFn: () => isLiked(user!.id, videoId),
    enabled: !!user,
  });
}

// 내 좋아요 목록
export function useLikedVideos() {
  const { user } = useUser();
  return useQuery({
    queryKey: ["likes", user?.id],
    queryFn: () => getLikedVideos(user!.id),
    enabled: !!user,
  });
}

// 좋아요 토글
export function useToggleLike(video: Video) {
  const { user } = useUser();
  const QueryClient = useQueryClient();
  return useMutation({
    mutationFn: (liked: boolean) =>
      liked ? removeLike(user!.id, video.id) : addLike(user!.id, video),
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["likes", user?.id] });
    },
  });
}
