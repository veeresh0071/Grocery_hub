import { Link } from 'react-router-dom';
import { Package, ChevronRight, Calendar, MapPin, DollarSign, CheckCircle, Circle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useOrderStore } from '../store/orderStore';
import { formatPrice } from '../utils/format';

const STATUS_STEPS = ['placed', 'packed', 'out_for_delivery', 'delivered'];
const STATUS_LABELS = {
  placed: 'Order Placed',
  packed: 'Packed',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
};

export default function OrdersPage() {
  const { isAuthenticated, user } = useAuthStore();
  const { getUserOrders } = useOrderStore();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
        <Package className="w-16 h-16 text-gray-300" />
        <h1 className="text-3xl font-bold text-gray-900">Please Login</h1>
        <p className="text-gray-600">Login to view your orders</p>
        <Link to="/login" className="btn-primary">
          Go to Login
        </Link>
      </div>
    );
  }

  const orders = getUserOrders(user.id);

  if (orders.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold">My Orders</h1>
        
        <div className="min-h-96 flex flex-col items-center justify-center card p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Orders Yet</h2>
          <p className="text-gray-600 mb-6 max-w-md">
            You haven't placed any orders yet. Start shopping now!
          </p>
          <Link to="/products" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">My Orders</h1>
        <p className="text-gray-600">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((order) => {
          const currentStatusIndex = STATUS_STEPS.indexOf(order.status);

          return (
            <div key={order.id} className="card overflow-hidden">
              {/* Order Header */}
              <div className="bg-gradient-to-r from-primary-50 to-primary-100 p-6 border-b border-gray-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Order ID</p>
                    <p className="text-2xl font-bold text-gray-900 font-mono">
                      {order.id}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Order Date</p>
                    <p className="text-lg font-semibold">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Status Timeline */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  {STATUS_STEPS.map((step, idx) => (
                    <div key={step} className="flex flex-col items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition ${
                          idx <= currentStatusIndex
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {idx <= currentStatusIndex ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <Circle className="w-6 h-6" />
                        )}
                      </div>
                      <span className="text-xs font-medium text-center max-w-20">
                        {STATUS_LABELS[step]}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="flex gap-1">
                  {STATUS_STEPS.map((step, idx) => (
                    <div
                      key={step}
                      className={`flex-1 h-1 rounded-full transition ${
                        idx <= currentStatusIndex ? 'bg-green-600' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Order Details */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 border-b border-gray-200">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="w-4 h-4 text-primary-600" />
                    <p className="text-sm text-gray-600">Delivery</p>
                  </div>
                  <p className="font-semibold text-gray-900">{order.slot.time}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary-600" />
                    <p className="text-sm text-gray-600">Address</p>
                  </div>
                  <p className="font-semibold text-gray-900">{order.address.city}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Package className="w-4 h-4 text-primary-600" />
                    <p className="text-sm text-gray-600">Items</p>
                  </div>
                  <p className="font-semibold text-gray-900">{order.items.length} items</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <DollarSign className="w-4 h-4 text-primary-600" />
                    <p className="text-sm text-gray-600">Total</p>
                  </div>
                  <p className="font-semibold text-primary-600 text-lg">
                    {formatPrice(order.total)}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6 bg-gray-50">
                <h4 className="font-semibold text-gray-900 mb-4">Items ({order.items.length})</h4>
                <div className="space-y-2">
                  {order.items.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-700">
                        {item.name} <span className="text-gray-500">x{item.quantity}</span>
                      </span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p className="text-sm text-gray-600 pt-2">
                      +{order.items.length - 3} more item{order.items.length - 3 > 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              </div>

              {/* Timeline */}
              <div className="p-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Timeline</h4>
                <div className="space-y-3">
                  {order.timeline.map((event, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900 capitalize">
                          {event.description}
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(event.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end">
                <button className="btn-secondary flex items-center space-x-2">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
