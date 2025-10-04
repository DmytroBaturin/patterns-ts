import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { patterns, routerMapper } from "./patterns";
import { BuilderPattern } from "./patterns/builder";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  routerMapper(patterns.builder, <BuilderPattern />),
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
