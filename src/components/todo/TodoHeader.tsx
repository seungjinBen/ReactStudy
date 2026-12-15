import { useAtom } from "jotai";
import { darkAtom, filterAtom } from "./atoms";
import type { Filter } from "./types";

const FILTERS: Filter[] = ["all", "active", "completed"];

export default function TodoHeader() {
  const [dark, setDark] = useAtom(darkAtom);
  const [filter, setFilter] = useAtom(filterAtom);

  return (
    <>
      <button onClick={() => setDark((prev) => !prev)}>
        {dark ? "🌙" : "☀️"}
      </button>
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`capitalize ${filter === f ? "underline font-bold" : ""}`}
        >
          {f}
        </button>
      ))}
    </>
  );
}
