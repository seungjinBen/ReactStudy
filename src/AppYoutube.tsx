import { Outlet } from "react-router-dom";
import HeaderBar from "./components/youtube/HeaderBar";

export default function AppYoutube() {
  return (
    <div>
      <HeaderBar />
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </div>
  );
}
