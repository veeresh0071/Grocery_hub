import { useEffect, useState } from 'react';
import { TrendingUp, Users, ShoppingCart, AlertTriangle } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useAdminStore } from '../../store/adminStore';
import { formatPrice } from '../../utils/format';

export default function AdminDashboard() {
  const { adminDarkMode } = useAdminStore();
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsRes, ordersRes] = await Promise.all([
          adminService.getDashboardStats(),
          adminService.getRecentOrders(),
        ]);

        setStats(statsRes.stats);
        setRecentOrders(ordersRes.orders);
      } catch (error) {
        console.error('Failed to load dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className={`rounded-lg p-6 ${
      adminDarkMode
        ? 'bg-gray-800 border border-gray-700'
        : 'bg-white border border-gray-200'
    }`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className={`text-3xl font-bold ${color}`}>{value}</p>
        </div>
        <Icon className={`w-8 h-8 ${color} opacity-20`} />
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className={`mt-2 ${adminDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={TrendingUp}
          label="Today's Revenue"
          value={formatPrice(stats.todayRevenue)}
          color="text-green-600"
        />
        <StatCard
          icon={ShoppingCart}
          label="Today's Orders"
          value={stats.todayOrders}
          color="text-blue-600"
        />
        <StatCard
          icon={Users}
          label="New Customers"
          value={stats.newCustomers}
          color="text-purple-600"
        />
        <StatCard
          icon={AlertTriangle}
          label="Low Stock Items"
          value={stats.lowStockItems}
          color="text-orange-600"
        />
      </div>

      {/* Recent Orders */}
      <div className={`rounded-lg p-6 ${
        adminDarkMode
          ? 'bg-gray-800 border border-gray-700'
          : 'bg-white border border-gray-200'
      }`}>
        <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className={adminDarkMode ? 'border-gray-700' : 'border-gray-200'}>
              <tr className={`border-b ${adminDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="text-left py-3 px-4 font-semibold">Order ID</th>
                <th className="text-left py-3 px-4 font-semibold">Customer</th>
                <th className="text-left py-3 px-4 font-semibold">Amount</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className={`border-b ${adminDarkMode ? 'border-gray-700' : 'border-gray-200'} hover:bg-gray-50`}
                >
                  <td className="py-3 px-4">{order.order_number}</td>
                  <td className="py-3 px-4">{order.customer_name}</td>
                  <td className="py-3 px-4 font-semibold">{formatPrice(order.total)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'placed' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
