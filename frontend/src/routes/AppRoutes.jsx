import { Route, Routes } from "react-router-dom";

import AdminDashboardPage from "../pages/AdminDashboard";
import CategoryPage from "../pages/Category";
import ChangePasswordPage from "../pages/ChangePassword";
import ChatPage from "../pages/Chat";
import DashboardPage from "../pages/Dashboard";
import EditProfilePage from "../pages/EditProfile";
import FavoritesPage from "../pages/Favorites";
import ForgotPasswordPage from "../pages/ForgotPassword";
import HomePage from "../pages/Home";
import LoginPage from "../pages/Login";
import MovieDetailsPage from "../pages/MovieDetails";
import NotFoundPage from "../pages/NotFound";
import NotificationsPage from "../pages/Notifications";
import ProfilePage from "../pages/Profile";
import RegisterPage from "../pages/Register";
import ResetPasswordPage from "../pages/ResetPassword";
import SearchPage from "../pages/Search";
import SetPasswordPage from "../pages/SetPassword";
import SettingsPage from "../pages/Settings";
import VerifyEmailPage from "../pages/VerifyEmail";
import WatchLaterPage from "../pages/WatchLater";
import WatchMoviePage from "../pages/WatchMovie";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email/:token" element={<VerifyEmailPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route path="/movies/:slug" element={<MovieDetailsPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/category/:slug" element={<CategoryPage />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/edit" element={<EditProfilePage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />
        <Route path="/set-password" element={<SetPasswordPage />} />
        <Route path="/watch/:slug" element={<WatchMoviePage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/watch-later" element={<WatchLaterPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
