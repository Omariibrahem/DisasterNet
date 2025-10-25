import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css"; // Our global styles

// 1. Import our new pages
import WelcomePage from "./pages/WelcomePage";
import DashboardPage from "./pages/DashboardPage";

// 2. Create the routes
const router = createBrowserRouter([
  {
    path: "/", // The "home" URL
    element: <WelcomePage />,
  },
  {
    path: "/dashboard", // The "dashboard" URL
    element: <DashboardPage />,
  },
]);

// 3. Tell React to render our router
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
