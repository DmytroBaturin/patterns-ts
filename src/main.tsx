import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { patterns, routerMapper } from "./patterns";
import { BuilderPattern } from "./patterns/builder";
import { AbstractFactoryPattern } from "@/patterns/abstract-factory";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  routerMapper(patterns.builder, <BuilderPattern />),
  routerMapper(patterns.abstractFactory, <AbstractFactoryPattern />),
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
