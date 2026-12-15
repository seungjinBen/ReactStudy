import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
// import router from "./router/router.tsx";
// import { RouterProvider } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import { youtubeRouter } from "./router/youtubeRouter.tsx";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5분동안 재요청 X
      refetchOnWindowFocus: false, // 탭 전환 시 재요청 안함
      retry: 1, // 실패 시 재시도 1번만, (기본은 3번임)
    },
  },
});
// 컴포넌트 외부에서 QueryClient 인스턴스 생성 (렌더링마다 재생성 방지)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider> */}
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={youtubeRouter} />
    </QueryClientProvider>
  </StrictMode>,
);
