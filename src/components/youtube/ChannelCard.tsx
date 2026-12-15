import { useChannel } from "./hooks/useVideo";

type Props = {
  channelId: string;
};

export default function ChannelCard({ channelId }: Props) {
  const { data: channel, isLoading, isError } = useChannel(channelId);

  if (isLoading) {
    return <div className="mt-4 h-20 rounded-xl bg-gray-100 animate-pulse" />;
  }
  if (isError)
    return (
      <p className="mt-4 text-sm text-red-500">채널 정보를 불러오지 못했어요</p>
    );
  if (!channel) return null;

  const { title, customUrl, description, publishedAt, thumbnails } =
    channel.snippet;

  return (
    <div className="flex gap-4 mt-4 p-4 rounded-xl border border-gray-200">
      <img
        src={thumbnails.default.url}
        alt={title}
        className="w-16 h-16 rounded-full object-cover shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-bold">{title}</h2>
            <p className="text-sm text-gray-500">
              {customUrl} · 개설일 {new Date(publishedAt).toLocaleDateString()}
            </p>
          </div>
          <button className="px-4 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800">
            구독
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-700 line-clamp-2">{description}</p>
      </div>
    </div>
  );
}
