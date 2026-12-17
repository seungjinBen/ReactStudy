type Props = { videoId?: string };

export default function BlurBackground({ videoId }: Props) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {videoId && (
        <img
          key={videoId}
          src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
          alt=""
          className="size-full object-cover scale-125 blur-3xl animate-in fade-in duration-700"
        />
      )}
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}
