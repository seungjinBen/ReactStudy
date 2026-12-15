import { createBrowserRouter } from "react-router-dom";
import App from "@/App";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "class/dataset",
        element: <div>Structured Reports</div>,
      },
    ],
  },
]);

export default router;
