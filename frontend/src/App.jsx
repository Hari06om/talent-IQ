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

function App() {
  const { isAuthenticated, isLoading } = useAuth();

  // Prevent flickering effect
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
      </Routes>

      <Toaster toastOptions={{ duration: 3000 }} />
    </>
  );
}

export default App;
