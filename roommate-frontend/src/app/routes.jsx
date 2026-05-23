import { createBrowserRouter } from "react-router-dom";

import Splash from "../pages/Splash";
import Auth from "../pages/Auth";
import Onboarding from "../pages/Onboarding";
import Home from "../pages/Home";
import MatchDetail from "../pages/MatchDetail";
import Chat from "../pages/Chat";
import Profile from "../pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Splash />,
  },
  {
    path: "/auth",
    element: <Auth />,
  },
  {
    path: "/onboarding",
    element: <Onboarding />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/match/:id",
    element: <MatchDetail />,
  },
  {
    path: "/chat/:id",
    element: <Chat />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
]);