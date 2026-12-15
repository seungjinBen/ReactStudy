import { Outlet } from "react-router-dom";
import HeaderBar from "./components/youtube/HeaderBar";
import { UserProvider } from "./components/youtube/context/UserProvider";

export default function AppYoutube() {
  return (
    <UserProvider>
      <div>
        <HeaderBar />
        <main>
          <Outlet />
        </main>
        <footer></footer>
      </div>
    </UserProvider>
  );
}
