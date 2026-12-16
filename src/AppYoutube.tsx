import { Outlet } from "react-router-dom";
import { UserProvider } from "./components/youtube/context/UserProvider";
import { useState } from "react";
import PlayerPanel from "./components/youtube/player/PlayerPanel";
import Logo from "./components/youtube/layout/Logo";
import SearchBar from "./components/youtube/layout/SearchBar";
import UserMenu from "./components/youtube/user/UserMenu";

export type LayoutContext = {
  selectVideo: (id: string) => void;
};

export default function AppYoutube() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <UserProvider>
      <div className="flex h-screen">
        {/* 왼쪽: 로고 + CD */}
        <aside className="relative isolate overflow-hidden flex flex-col w-3/5 shrink-0 bg-gray-900">
          <div className="flex items-center h-16 px-6 shrink-0">
            <Logo />
          </div>
          <div className="flex-1 overflow-y-auto px-6 pt-8 pb-10">
            <PlayerPanel videoId={selectedId} onSelect={setSelectedId} />
          </div>
        </aside>

        {/* 오른쪽: 검색/로그인 + 리스트 */}
        <div className="flex flex-col flex-1 min-w-0">
          <div
            className="flex items-center justify-between gap-4 h-16 px-6 shrink-0
                      border-b border-gray-200"
          >
            <SearchBar />
            <UserMenu />
          </div>
          <main className="flex-1 overflow-y-auto">
            <Outlet
              context={{ selectVideo: setSelectedId } satisfies LayoutContext}
            />
          </main>
        </div>
      </div>
    </UserProvider>
  );
}
