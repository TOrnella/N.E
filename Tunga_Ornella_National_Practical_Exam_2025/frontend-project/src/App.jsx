import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SpareParts from "./pages/SpareParts";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import StockIn from "./pages/StockIn";
import StockOut from "./pages/StockOut";

export default function App() {
  const { user } = useAuth();
  const isAuth = !!user;

  return (
    <Router>
      <Routes>
        <Route path="/login" element={isAuth ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/register" element={isAuth ? <Navigate to="/dashboard" replace /> : <Register />} />

        <Route path="/" element={isAuth ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="/dashboard" element={isAuth ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="/spareparts" element={isAuth ? <SpareParts /> : <Navigate to="/login" replace />} />
        <Route path="/stockin" element={isAuth ? <StockIn /> : <Navigate to="/login" replace />} />
        <Route path="/stockout" element={isAuth ? <StockOut /> : <Navigate to="/login" replace />} />
        <Route path="/reports" element={isAuth ? <Reports /> : <Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
