import axios from "axios";
import type { Channel, SearchItem, Video } from "../types";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

const youtube = axios.create({
  baseURL: "https://youtube.googleapis.com/youtube/v3",
  params: { key: API_KEY },
});

export async function getVideos(keyword?: string): Promise<Video[]> {
  // const url = keyword ? "/data/keywordVideo.json" : "/data/hotVideo.json";
  if (keyword) {
    const { data } = await youtube.get<{ items: SearchItem[] }>("/search", {
      params: {
        part: "snippet",
        maxResults: 25,
        type: "video",
        q: keyword,
      },
    });

    return data.items.map((item) => ({
      ...item,
      id: item.id.videoId,
    }));
  }

  const { data } = await youtube.get<{ items: Video[] }>("/videos", {
    params: {
      part: "snippet",
      chart: "mostPopular",
      maxResults: 25,
      regionCode: "KR",
    },
  });
  return data.items;
}

export async function getVideo(videoId: string): Promise<Video | null> {
  const { data } = await youtube.get<{ items: Video[] }>("/videos", {
    params: {
      part: "snippet",
      id: videoId,
    },
  });
  return data.items[0] ?? null;
}

// 영상 클릭시 일단은, 고정된 채널값의 상세데이터를 반환.
export async function getChannel(channelId: string): Promise<Channel | null> {
  const { data } = await youtube.get<{ items: Channel[] }>("/channels", {
    params: {
      part: "snippet",
      id: channelId,
    },
  });
  return data.items[0] ?? null;
}
