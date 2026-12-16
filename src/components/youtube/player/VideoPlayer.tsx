import { useRef, useState, useEffect, type ReactNode } from "react";
import YouTube, { type YouTubeEvent, type YouTubePlayer } from "react-youtube";
import { FaPlay, FaPause } from "react-icons/fa";
import { formatTime } from "@/lib/utils";

type Props = { videoId: string; children?: ReactNode };

export default function VideoPlayer({ videoId, children }: Props) {
  const playerRef = useRef<YouTubePlayer | null>(null); // 플레이어 객체 보관
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0); // 현재 재생시점
  const [duration, setDuration] = useState(0);

  // 플레이어 준비완료 -> 객체를 ref에 저장
  const handleReady = async (e: YouTubeEvent) => {
    playerRef.current = e.target;
    setDuration(await e.target.getDuration());
    setReady(true);
  };

  // 재생 <-> 멈춤
  const handleToggle = async () => {
    const player = playerRef.current;
    if (!player) return;
    if (playing) await player.pauseVideo();
    else await player.playVideo();
  };

  const handlePause = async () => {
    setPlaying(false);
    const time = await playerRef.current?.getCurrentTime();
    setCurrent(time ?? 0);
  };

  // 재생 중일때만 0.5초마다 현재시점 갱신
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(async () => {
      const t = await playerRef.current?.getCurrentTime();
      setCurrent(t ?? 0);
    }, 500);
    return () => clearInterval(id);
  }, [playing]);

  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div className="flex flex-col items-center">
      {/* ===== CD ===== */}
      <div className="relative w-full max-w-sm aspect-square">
        {/* 디스크 (회전) */}
        <div
          className="absolute inset-0 overflow-hidden rounded-full bg-gray-900 shadow-2xl
                     ring-4 ring-white/10 animate-[spin_8s_linear_infinite]"
          style={{ animationPlayState: playing ? "running" : "paused" }}
        >
          <YouTube
            videoId={videoId}
            className="absolute inset-0"
            iframeClassName="absolute top-1/2 left-1/2 h-full w-[178%]
                             -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            opts={{
              playerVars: {
                controls: 0, // YouTube 기본 컨트롤 숨김
                disablekb: 1, // 키보드 단축키 끔
                fs: 0, // 전체화면 버튼 숨김
                rel: 0,
                iv_load_policy: 3, // 영상 위 주석 숨김
                playsinline: 1, // 모바일에서 전체화면으로 튀지 않게
              },
            }}
            onReady={handleReady}
            onPlay={() => setPlaying(true)}
            onPause={handlePause}
            onEnd={() => setPlaying(false)}
          />
          {/* 커버 이미지로 CD배경을 설정 */}

          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            className="absolute inset-0 w-full h-full object-cover scale-[1.35] pointer-events-none"
          />

          {/* 홈 무늬 */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "repeating-radial-gradient(circle, transparent 0 3px, rgba(0,0,0,0.12) 3px 4px)",
            }}
          />
        </div>

        {/* 반사광 (회전 X) */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none mix-blend-screen opacity-50"
          style={{
            background:
              "conic-gradient(from 30deg, transparent 0deg, rgba(255,255,255,0.5) 20deg, transparent 50deg, rgba(180,120,255,0.35) 120deg, transparent 160deg, rgba(255,255,255,0.5) 200deg, transparent 230deg, rgba(120,220,255,0.35) 300deg, transparent 340deg)",
          }}
        />

        {/* 가운데 구멍 = 재생/멈춤 버튼 (회전 X) */}
        <button
          type="button"
          onClick={handleToggle}
          disabled={!ready}
          aria-label={playing ? "멈춤" : "재생"}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     flex items-center justify-center size-24 rounded-full
                     bg-white/90 ring-[10px] ring-white/40 shadow-xl backdrop-blur
                     text-gray-900 text-2xl transition-transform
                     hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {playing ? <FaPause /> : <FaPlay className="ml-1" />}
        </button>
      </div>
      {children}
      {/* ===== 진행 바 ===== */}
      <div className="flex items-center w-full max-w-sm gap-3 mt-4 text-xs text-white/60 tabular-nums">
        <span>{formatTime(current)}</span>
        <div className="flex-1 h-1 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full bg-white transition-[width] duration-500 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}
