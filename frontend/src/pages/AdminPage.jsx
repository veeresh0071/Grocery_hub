import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminProducts from './admin/AdminProducts';
import AdminOrders from './admin/AdminOrders';
import { useAdminStore } from '../store/adminStore';
import { useAuthStore } from '../store/authStore';

export default function AdminPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { currentPage } = useAdminStore();

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <AdminProducts />;
      case 'orders':
        return <AdminOrders />;
      default:
        return <AdminDashboard />;
    }
  };

  return <AdminLayout>{renderPage()}</AdminLayout>;
}
