import AppYoutube from "@/AppYoutube";
import ItemList from "@/components/youtube/ItemList";
import MoreVideo from "@/components/youtube/MoreVideo";
import MyPage from "@/components/youtube/MyPage";

import { createBrowserRouter } from "react-router-dom";

export const youtubeRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppYoutube />,
    children: [
      { index: true, element: <ItemList /> },
      {
        path: "videos/:keyword",
        element: <ItemList />,
      },
      {
        path: "watch/:videoId",
        element: <MoreVideo />,
      },
      {
        path: "me",
        element: <MyPage />,
      },
    ],
  },
]);
