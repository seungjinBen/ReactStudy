import type { Channel, SearchItem, Video } from "../types";

export async function getVideos(keyword?: string): Promise<Video[]> {
  const url = keyword ? "/data/keywordVideo.json" : "/data/hotVideo.json";

  const res = await fetch(url);
  const json = await res.json();

  if (keyword) {
    return json.items.map((item: SearchItem) => ({
      ...item,
      id: item.id.videoId,
    }));
  }
  return json.items;
}

export async function getVideo(videoId: string): Promise<Video | null> {
  const hot = await getVideos();
  const searched = await getVideos("search");
  const all = [...hot, ...searched];

  return all.find((video) => video.id === videoId) ?? null;
}

export async function getChannel(channelId: string): Promise<Channel | null> {
  const res = await fetch(`/data/moreChannel.json?id=${channelId}`);
  const json = await res.json();
  return json.items[0] ?? null;
}
