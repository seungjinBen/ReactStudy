export { cn } from "cn";
import { format, register } from "timeago.js";
import ko from "timeago.js/lib/lang/ko";

register("ko", ko); // 한국어 등록 (파일이 처음 불러와질 때 한 번 실행됨)

export function formatAgo(date: string) {
  return format(date, "ko");
}

// "PT1H2M5S" → "1:02:05", "PT4M13S" → "4:13", "PT45S" → "0:45"
export function formatDuration(iso: string) {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "";

  const [, h, m = "0", s = "0"] = match;
  const ss = s.padStart(2, "0"); // 2자리로 0을 채워줌

  if (h) {
    return `${h}:${m.padStart(2, "0")}:${ss}`; // 1시간 이상
  }
  return `${m}:${ss}`; // 1시간 미만
}

// 83.4 → "1:23", 3725 → "1:02:05"
export function formatTime(sec: number) {
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
