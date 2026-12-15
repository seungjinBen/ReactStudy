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
  // 목업에는 단건 조회가 없으니 두 목록에서 찾기
  const all = [...(await getVideos()), ...(await getVideos("mock"))];
  return all.find((v) => v.id === videoId) ?? null;
}

export async function getChannel(_channelId: string): Promise<Channel | null> {
  const res = await fetch("/data/moreChannel.json");
  const json = await res.json();
  return json.items[0] ?? null;
}
