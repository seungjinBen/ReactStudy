import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export type User = {
  id: string;
  name: string;
  avatar: string;
};

const DEFAULT_USERS: User[] = [
  { id: "user1", name: "철수", avatar: "🐶" },
  { id: "user2", name: "영희", avatar: "🐱" },
  { id: "user3", name: "민수", avatar: "🐰" },
];

export async function seedUsers() {
  for (const user of DEFAULT_USERS) {
    const { id, ...data } = user;
    await setDoc(doc(db, "users", id), data); // // users/user1 에 { name, avatar } 저장
  }
}

export async function getUsers(): Promise<User[]> {
  let snap = await getDocs(collection(db, "users"));

  if (snap.empty) {
    await seedUsers();
    snap = await getDocs(collection(db, "users"));
  }

  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as User);
}
