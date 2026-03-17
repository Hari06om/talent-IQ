import { Navigate, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import { Toaster } from "react-hot-toast";
import DashboardPage from "./pages/DashBoardPage.jsx";
import ProblemPage from "./pages/ProblemPage";
import ProblemsPage from "./pages/ProblemsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfileCard from "./components/ProfileCard.jsx";
import { useAuth } from "./context/AuthContext";
import VerifyEmailPage from "./pages/VerifyEmailPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import ResetPasswordPage from "./pages/ResetPasswordPage.jsx";
import CheckEmailPage from "./pages/CheckEmailPage.jsx";
import SessionPage from "./pages/SessionPage.jsx"; // ← ADD THIS

function App() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <>
      <Routes>
        <Route path="/" element={!isAuthenticated ? <HomePage /> : <Navigate to={"/dashboard"} />} />
        <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to={"/dashboard"} />} />
        <Route path="/register" element={!isAuthenticated ? <RegisterPage /> : <Navigate to={"/dashboard"} />} />
        <Route path="/dashboard" element={isAuthenticated ? <DashboardPage /> : <Navigate to={"/login"} />} />
        <Route path="/problems" element={isAuthenticated ? <ProblemsPage /> : <Navigate to={"/login"} />} />
        <Route path="/problem/:id" element={isAuthenticated ? <ProblemPage /> : <Navigate to={"/login"} />} />
        <Route path="/profile" element={isAuthenticated ? <ProfileCard /> : <Navigate to={"/login"} />} />
        <Route path="/session/:id" element={isAuthenticated ? <SessionPage /> : <Navigate to={"/login"} />} /> {/* ← ADD THIS */}
        <Route path="/check-email" element={<CheckEmailPage/>} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>

      <Toaster toastOptions={{ duration: 3000 }} />
    </>
  );
}

export default App;