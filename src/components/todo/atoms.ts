import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import type { Todo, Filter } from "./types";

// localStorage에 자동 저장되는 atom
export const todosAtom = atomWithStorage<Todo[]>("todos", [], undefined, {
  getOnInit: true,
});
export const darkAtom = atomWithStorage<boolean>("dark", false, undefined, {
  getOnInit: true,
});

// 일반 atom (저장 안 함)
export const filterAtom = atom<Filter>("all");

// 파생 atom: 다른 atom 값으로 계산됨 (읽기 전용)
export const filteredTodosAtom = atom((get) => {
  const todos = get(todosAtom);
  const filter = get(filterAtom);

  return todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done; // done이 true인것만 남김
    return true;
  });
});
