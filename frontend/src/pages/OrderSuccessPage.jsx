import { useParams, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, ArrowRight, Download } from 'lucide-react';
import { useState } from 'react';
import { useOrderStore } from '../store/orderStore';
import { formatPrice } from '../utils/format';
import { invoiceService } from '../services/invoiceService';
import { useToastStore } from '../store/toastStore';

export default function OrderSuccessPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderById } = useOrderStore();
  const { addToast } = useToastStore();
  const [downloadingInvoice, setDownloadingInvoice] = useState(false);
  const order = getOrderById(orderId);

  const handleDownloadInvoice = async () => {
    try {
      setDownloadingInvoice(true);
      const response = await invoiceService.downloadInvoice(orderId);
      
      // Create blob URL and trigger download
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${order.id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      addToast('Invoice downloaded successfully', 'success');
    } catch (error) {
      console.error('Failed to download invoice:', error);
      addToast('Failed to download invoice', 'error');
    } finally {
      setDownloadingInvoice(false);
    }
  };

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg mb-4">Order not found</p>
        <button onClick={() => navigate('/orders')} className="btn-primary">
          View Orders
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-12">
      {/* Success Card */}
      <div className="card p-8 text-center space-y-6">
        <div className="flex justify-center">
          <CheckCircle className="w-20 h-20 text-green-600" />
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Order Placed Successfully!
          </h1>
          <p className="text-gray-600 text-lg">
            Thank you for your order. We've sent a confirmation email.
          </p>
        </div>

        {/* Order ID */}
        <div className="bg-primary-50 p-6 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Order ID</p>
          <p className="text-2xl font-bold text-primary-600 font-mono">{order.id}</p>
          <p className="text-xs text-gray-500 mt-2">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Order Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <Truck className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="font-semibold text-gray-900">Delivery</p>
            <p className="text-sm text-gray-600 mt-1">{order.slot.time}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <Home className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="font-semibold text-gray-900">Address</p>
            <p className="text-sm text-gray-600 mt-1">{order.address.city}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <Package className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="font-semibold text-gray-900">Items</p>
            <p className="text-sm text-gray-600 mt-1">{order.items.length} items</p>
          </div>
        </div>

        {/* Order Items */}
        <div className="border-t pt-6 text-left">
          <h3 className="font-semibold text-lg mb-4">Order Items</h3>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-700">
                <span className="text-sm">
                  {item.name} <span className="text-gray-500">x{item.quantity}</span>
                </span>
                <span className="font-medium">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Order Total */}
        <div className="bg-gray-50 p-4 rounded-lg text-left space-y-2 border-t">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Delivery</span>
            <span>{formatPrice(order.delivery)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax</span>
            <span>{formatPrice(order.tax)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t pt-2">
            <span>Total</span>
            <span className="text-primary-600">{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-sm">
          <p className="text-blue-900">
            <span className="font-semibold">Payment Method:</span>{' '}
            {order.paymentMethod === 'cod' && 'Cash on Delivery'}
            {order.paymentMethod === 'upi' && 'UPI'}
            {order.paymentMethod === 'card' && 'Credit/Debit Card'}
          </p>
          {order.paymentMethod === 'cod' && (
            <p className="text-blue-800 mt-2">
              Payment will be collected at the time of delivery
            </p>
          )}
        </div>
      </div>

      {/* Next Steps */}
      <div className="card p-6">
        <h3 className="text-lg font-bold mb-4">What's Next?</h3>
        <ul className="space-y-3">
          <li className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700">Order confirmed and payment received</span>
          </li>
          <li className="flex items-start space-x-3">
            <Package className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700">Order will be packed by our team</span>
          </li>
          <li className="flex items-start space-x-3">
            <Truck className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700">Out for delivery during your slot</span>
          </li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleDownloadInvoice}
          disabled={downloadingInvoice}
          className="btn-secondary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <Download className="w-5 h-5" />
          <span>{downloadingInvoice ? 'Downloading...' : 'Download Invoice'}</span>
        </button>
        <Link to="/orders" className="btn-primary flex-1 flex items-center justify-center space-x-2">
          <span>Track Order</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
        <Link to="/products" className="btn-secondary flex-1">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
