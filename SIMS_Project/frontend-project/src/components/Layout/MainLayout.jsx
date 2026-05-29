import { useEffect, useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authAPI } from '../../utils/api';
import Navbar from './Sidebar';
import Footer from './Footer';

export default function MainLayout() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    authAPI.getMe()
      .then(res => setUser(res.data))
      .catch(() => {
        navigate('/login');
        toast.error('Session expired. Please login again.');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch {
      toast.error('Logout failed');
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-cream">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-rust border-t-transparent rounded-full animate-spin"></div>
          <p className="text-graphite/60 text-base font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet context={{ user }} />
      </main>
      <Footer />
    </div>
  );
}
