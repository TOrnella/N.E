import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./api/auth";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Cars from "./pages/Cars";
import Services from "./pages/Services";
import Records from "./pages/Records";
import Payments from "./pages/Payments";
import Reports from "./pages/Reports";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-center text-steel">Loading…</div>;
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
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/"         element={<Protected><Dashboard /></Protected>} />
        <Route path="/cars"     element={<Protected><Cars /></Protected>} />
        <Route path="/services" element={<Protected><Services /></Protected>} />
        <Route path="/records"  element={<Protected><Records /></Protected>} />
        <Route path="/payments" element={<Protected><Payments /></Protected>} />
        <Route path="/reports"  element={<Protected><Reports /></Protected>} />
        <Route path="*"         element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}