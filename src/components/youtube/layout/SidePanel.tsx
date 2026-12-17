import type { ReactNode } from "react";

type Props = {
  title: string;
  grow: number; // 차지할 비율
  action?: ReactNode;
  children: ReactNode;
};

export default function SidePanel({ title, grow, action, children }: Props) {
  return (
    <section
      style={{ flexGrow: grow }}
      className="flex flex-col basis-0 min-h-16 overflow-hidden
             rounded-2xl bg-black/10 ring-1 ring-white/10 shadow-lg text-white
             transition-[flex-grow] duration-500 ease-out"
    >
      <div className="flex items-center justify-between h-16 shrink-0 px-6">
        <h2 className="text-xl font-bold">{title}</h2>
        {action}
      </div>
      <div className="flex-1 min-h-0">{children}</div>
    </section>
  );
}
