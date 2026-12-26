
import { createBrowserRouter, Navigate } from "react-router";

import { LoginPage } from "../../features/auth/pages/LoginPage";
import { RegisterPage } from "../../features/auth/pages/RegisterPage";
import { ForgotPasswordPage } from "../../features/auth/pages/ForgotPasswordPage";
import { GalleryPage } from "../../features/photos/pages/GalleryPage";
import { AlbumsPage } from "../../features/albums/pages/AlbumsPage";
import { FavoritesPage } from "../../features/favorites/pages/FavoritesPage";
import { TrashPage } from "../../features/trash/pages/TrashPage";
import { ProfilePage } from "../../features/profile/pages/ProfilePage";

import { AuthenticatedLayout } from "../../layouts/AuthenticatedLayout";

import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AuthenticatedLayout />,
        children: [
          {
            path: "/dashboard",
            element: <GalleryPage />,
          },
          {
            path: "/albums",
            element: <AlbumsPage />,
          },
          {
            path: "/favorites",
            element: <FavoritesPage />,
          },
          {
            path: "/trash",
            element: <TrashPage />,
          },
          {
            path: "/profile",
            element: <ProfilePage />,
          },
        ],
      },
    ],
  },
]);
