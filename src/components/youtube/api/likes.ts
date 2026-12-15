import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import type { Video } from "../types";

import { db } from "@/lib/firebase";

export type LikedVideo = {
  videoId: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
};

// users/{userId}/likes/{videoId}
const likeRef = (userId: string, videoId: string) =>
  doc(db, "users", userId, "likes", videoId);

export async function isLiked(userId: string, videoId: string) {
  const snap = await getDoc(likeRef(userId, videoId));
  return snap.exists();
}

export async function addLike(userId: string, video: Video) {
  await setDoc(likeRef(userId, video.id), {
    title: video.snippet.title,
    thumbnail: video.snippet.thumbnails.medium.url,
    channelTitle: video.snippet.channelTitle,
    likedAt: serverTimestamp(),
  });
}

export async function removeLike(userId: string, videoId: string) {
  await deleteDoc(likeRef(userId, videoId));
}

export async function getLikedVideos(userId: string): Promise<LikedVideo[]> {
  const q = query(
    collection(db, "users", userId, "likes"),
    orderBy("likedAt", "desc"), // 최근 좋아요 누른 순
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ videoId: d.id, ...d.data() }) as LikedVideo);
}
