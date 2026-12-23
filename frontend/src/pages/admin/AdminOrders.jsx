import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useAdminStore } from '../../store/adminStore';
import { formatPrice } from '../../utils/format';
import AdminOrderModal from '../../components/AdminOrderModal';

export default function AdminOrders() {
  const { adminDarkMode } = useAdminStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const response = await adminService.getAdminOrders({
          status: status || undefined,
          limit: 50,
        });
        setOrders(response.orders);
      } catch (error) {
        console.error('Failed to load orders:', error);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [status]);

  const handleOrderClick = async (order) => {
    try {
      // Fetch full order details with items
      const response = await adminService.getAdminOrderDetail(order.id);
      setSelectedOrder(response.order);
      setShowModal(true);
    } catch (error) {
      console.error('Failed to load order details:', error);
    }
  };

  const handleOrderUpdated = async () => {
    // Reload orders list
    try {
      const response = await adminService.getAdminOrders({
        status: status || undefined,
        limit: 50,
      });
      setOrders(response.orders);
      setShowModal(false);
    } catch (error) {
      console.error('Failed to reload orders:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-3xl font-bold">Orders</h1>

      {/* Filters */}
      <div className="flex space-x-4">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={`px-4 py-2 rounded-lg border ${
            adminDarkMode
              ? 'bg-gray-800 border-gray-700'
              : 'bg-white border-gray-200'
          }`}
        >
          <option value="">All Statuses</option>
          <option value="placed">Placed</option>
          <option value="packed">Packed</option>
          <option value="out_for_delivery">Out for Delivery</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className={`rounded-lg overflow-hidden border ${
        adminDarkMode
          ? 'bg-gray-800 border-gray-700'
          : 'bg-white border-gray-200'
      }`}>
        {loading ? (
          <div className="p-8 text-center">Loading orders...</div>
        ) : (
          <table className="w-full text-sm">
            <thead className={`border-b ${adminDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Order ID</th>
                <th className="text-left py-3 px-4 font-semibold">Customer</th>
                <th className="text-left py-3 px-4 font-semibold">Total</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => handleOrderClick(order)}
                  className={`border-b ${adminDarkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'} cursor-pointer transition-colors`}
                >
                  <td className="py-3 px-4 font-semibold">{order.order_number}</td>
                  <td className="py-3 px-4">{order.customer_name}</td>
                  <td className="py-3 px-4">{formatPrice(order.total)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'placed' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex items-center justify-between">
                    {new Date(order.created_at).toLocaleDateString()}
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Order Detail Modal */}
      <AdminOrderModal
        order={selectedOrder}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onOrderUpdated={handleOrderUpdated}
      />
    </div>
  );
}
