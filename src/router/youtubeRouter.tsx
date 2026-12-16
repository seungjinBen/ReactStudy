import AppYoutube from "@/AppYoutube";
import ItemList from "@/components/youtube/pages/ItemList";
import MyPage from "@/components/youtube/pages/MyPage";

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
        path: "me",
        element: <MyPage />,
      },
    ],
  },
]);
