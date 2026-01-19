import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./styles/globals.css";
import { RouterProvider } from "react-router/dom";
import AppRoutes from "./routes/AppRoutes.tsx";
import FullPageLoader from "./components/FullPageLoader.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastContainer theme="colored" className="text-[1.4rem]" />
      <Suspense fallback={<FullPageLoader />}>
        <RouterProvider router={AppRoutes} />
      </Suspense>
    </QueryClientProvider>
  </StrictMode>,
);
