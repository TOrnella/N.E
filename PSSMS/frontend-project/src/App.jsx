import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./api/auth";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import Cars from "./pages/Cars";
import Slots from "./pages/Slots";
import Records from "./pages/Records";
import Payments from "./pages/Payments";
import Reports from "./pages/Reports";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-center text-graphite">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">{children}</main>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/" element={<Protected><Dashboard /></Protected>} />
        <Route path="/cars" element={<Protected><Cars /></Protected>} />
        <Route path="/slots" element={<Protected><Slots /></Protected>} />
        <Route path="/records" element={<Protected><Records /></Protected>} />
        <Route path="/payments" element={<Protected><Payments /></Protected>} />
        <Route path="/reports" element={<Protected><Reports /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
