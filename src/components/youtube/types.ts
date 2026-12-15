export type Video = {
  id: string;
  snippet: {
    title: string;
    description: string;
    channelId: string;
    channelTitle: string;
    thumbnails: { medium: { url: string } };
  };
};
export type SearchItem = Omit<Video, "id"> & {
  id: { videoId: string };
};

export type Channel = {
  id: string;
  snippet: {
    title: string;
    description: string;
    customUrl: string;
    publishedAt: string;
    thumbnails: { default: { url: string } };
  };
};
