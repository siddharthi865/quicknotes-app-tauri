import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import Edit from "../pages/Edit";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/new", element: <Edit /> },
  { path: "/edit/:id", element: <Edit /> },
]);
