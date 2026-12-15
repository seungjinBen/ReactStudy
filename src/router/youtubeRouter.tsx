import AppYoutube from "@/AppYoutube";
import ItemList from "@/components/youtube/ItemList";
import MoreVideo from "@/components/youtube/MoreVideo";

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
        path: "video/more",
        element: <MoreVideo />,
      },
    ],
  },
]);
