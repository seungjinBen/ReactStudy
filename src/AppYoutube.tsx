import { Outlet } from "react-router-dom";
import { UserProvider } from "./components/youtube/context/UserProvider";
import { useState } from "react";
import PlayerPanel from "./components/youtube/player/PlayerPanel";
import Logo from "./components/youtube/layout/Logo";
import SearchBar from "./components/youtube/layout/SearchBar";
import UserMenu from "./components/youtube/user/UserMenu";
import { useVideos } from "./components/youtube/hooks/useVideo";
import BlurBackground from "./components/youtube/layout/BlurBackground";
import SidePanel from "./components/youtube/layout/SidePanel";
import Recommend from "./components/youtube/player/Recommend";

export type LayoutContext = {
  selectVideo: (id: string) => void;
  currentId: string | null;
};

export default function AppYoutube() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data: videos = [] } = useVideos();
  const currentId = selectedId ?? videos[0]?.id ?? null;

  const [requestOpen, setRequestOpen] = useState(false);

  const topGrow = requestOpen ? 2 : 8;
  const bottomGrow = requestOpen ? 7.5 : 2.5;

  return (
    <UserProvider>
      <div className="relative isolate overflow-hidden flex h-screen bg-gray-900">
        <BlurBackground videoId={currentId ?? undefined} />
        {/* 왼쪽: 로고 + CD */}
        <aside className="flex flex-col w-3/5 shrink-0">
          <div className="flex items-center h-16 px-6 shrink-0">
            <Logo />
          </div>
          <div className="flex-1 overflow-y-auto px-6 pt-8 pb-6">
            <PlayerPanel currentId={currentId} onSelect={setSelectedId} />
          </div>
        </aside>

        {/* 오른쪽: 위, 아래 패널 */}
        <div
          className="flex flex-col flex-1 min-w-0 gap-16 p-4
             "
        >
          <SidePanel title="Playlist" grow={topGrow}>
            <main className="h-full">
              <Outlet
                context={
                  {
                    selectVideo: setSelectedId,
                    currentId,
                  } satisfies LayoutContext
                }
              />
            </main>
          </SidePanel>

          <SidePanel
            title="Search"
            grow={bottomGrow}
            action={
              requestOpen && (
                <button
                  type="button"
                  onClick={() => setRequestOpen(false)}
                  className="px-4 py-2 rounded-full bg-white/15 text-sm font-semibold
                 hover:bg-white/25 transition-colors"
                >
                  닫기
                </button>
              )
            }
          >
            <div className="flex flex-col gap-4 h-full overflow-y-auto px-6 pb-6">
              <div className="flex items-center gap-3 pt-5">
                <SearchBar
                  onOpen={() => setRequestOpen(true)}
                  onSearch={() => setRequestOpen(false)}
                />
                <div className="shrink-0">
                  <UserMenu />
                </div>
              </div>
              {requestOpen && <Recommend />}
            </div>
          </SidePanel>
        </div>
      </div>
    </UserProvider>
  );
}
