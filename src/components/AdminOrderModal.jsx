import { X, Download, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { formatPrice } from '../utils/format';
import { invoiceService } from '../services/invoiceService';
import { refundService } from '../services/refundService';
import { useToastStore } from '../store/toastStore';
import { adminService } from '../services/adminService';

export default function AdminOrderModal({ order, isOpen, onClose, onOrderUpdated }) {
  const { addToast } = useToastStore();
  const [downloadingInvoice, setDownloadingInvoice] = useState(false);
  const [refunding, setRefunding] = useState(false);
  const [showRefundForm, setShowRefundForm] = useState(false);
  const [refundAmount, setRefundAmount] = useState(order?.total || 0);
  const [refundReason, setRefundReason] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  if (!isOpen || !order) return null;

  const handleDownloadInvoice = async () => {
    try {
      setDownloadingInvoice(true);
      const response = await invoiceService.downloadAdminInvoice(order.id);
      
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${order.order_number}.pdf`);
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

  const handleProcessRefund = async (e) => {
    e.preventDefault();
    
    if (!refundReason.trim()) {
      addToast('Please provide a refund reason', 'error');
      return;
    }

    if (refundAmount <= 0 || refundAmount > order.total) {
      addToast('Invalid refund amount', 'error');
      return;
    }

    try {
      setRefunding(true);
      const response = await refundService.processRefund(order.id, {
        amount: refundAmount,
        reason: refundReason,
      });
      
      addToast('Refund processed successfully', 'success');
      setShowRefundForm(false);
      setRefundReason('');
      setRefundAmount(order.total);
      
      // Refresh order data
      if (onOrderUpdated) {
        onOrderUpdated();
      }
    } catch (error) {
      console.error('Failed to process refund:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Failed to process refund';
      addToast(errorMsg, 'error');
    } finally {
      setRefunding(false);
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    try {
      setUpdatingStatus(true);
      await adminService.updateOrderStatus(order.id, newStatus);
      addToast('Order status updated successfully', 'success');
      
      if (onOrderUpdated) {
        onOrderUpdated();
      }
    } catch (error) {
      console.error('Failed to update order status:', error);
      addToast('Failed to update order status', 'error');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getStatusFlow = () => {
    const flow = ['placed', 'packed', 'out_for_delivery', 'delivered'];
    const currentIndex = flow.indexOf(order.status);
    return flow.slice(currentIndex + 1);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Order #{order.order_number}</h2>
            <p className="text-sm text-gray-600 mt-1">
              {new Date(order.created_at).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Order Status */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-blue-900">Current Status</p>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800 capitalize">
                {order.status.replace('_', ' ')}
              </span>
            </div>
            
            {getStatusFlow().length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-blue-800 mb-2">Update Status:</p>
                <div className="flex gap-2 flex-wrap">
                  {getStatusFlow().map((status) => (
                    <button
                      key={status}
                      onClick={() => handleUpdateStatus(status)}
                      disabled={updatingStatus}
                      className="px-3 py-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-700 disabled:opacity-50"
                    >
                      → {status.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Customer Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Customer</p>
              <p className="font-semibold">{order.customer_name}</p>
              <p className="text-sm text-gray-600">{order.customer_email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Phone</p>
              <p className="font-semibold">{order.customer_phone}</p>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <p className="text-sm text-gray-600 mb-2">Delivery Address</p>
            <div className="bg-gray-50 p-3 rounded border">
              <p className="text-sm">{order.address_street}</p>
              <p className="text-sm">{order.address_city}, {order.address_state} {order.address_postal_code}</p>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <p className="text-sm text-gray-600 mb-2">Items</p>
            <div className="border rounded overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-3 py-2 font-semibold">Product</th>
                    <th className="text-center px-3 py-2 font-semibold">Qty</th>
                    <th className="text-right px-3 py-2 font-semibold">Price</th>
                    <th className="text-right px-3 py-2 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items?.map((item) => (
                    <tr key={item.id} className="border-b last:border-b-0">
                      <td className="px-3 py-2">{item.product_name}</td>
                      <td className="text-center px-3 py-2">{item.quantity}</td>
                      <td className="text-right px-3 py-2">{formatPrice(item.price)}</td>
                      <td className="text-right px-3 py-2 font-semibold">{formatPrice(item.price * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Order Total */}
          <div className="bg-gray-50 p-4 rounded border space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery</span>
              <span>{formatPrice(order.delivery_fee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax</span>
              <span>{formatPrice(order.tax)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary-600">{formatPrice(order.total)}</span>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-900">
              <span className="font-semibold">Payment Method:</span>{' '}
              {order.payment_method === 'cod' && 'Cash on Delivery'}
              {order.payment_method === 'razorpay' && 'Razorpay (Online)'}
            </p>
            <p className="text-sm text-green-900 mt-1">
              <span className="font-semibold">Status:</span>{' '}
              <span className={order.payment_status === 'paid' ? 'text-green-700' : order.payment_status === 'refunded' ? 'text-orange-700' : 'text-yellow-700'}>
                {order.payment_status.toUpperCase()}
              </span>
            </p>
          </div>

          {/* Refund Section */}
          {order.payment_status !== 'refunded' && (
            <div className="border rounded-lg p-4">
              {!showRefundForm ? (
                <button
                  onClick={() => setShowRefundForm(true)}
                  className="w-full px-4 py-2 rounded bg-red-100 text-red-700 hover:bg-red-200 font-semibold text-sm"
                >
                  Process Refund
                </button>
              ) : (
                <form onSubmit={handleProcessRefund} className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 p-3 rounded flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-800">
                      This action will process a refund and cannot be easily reversed. Please ensure you have the correct details.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Refund Amount</label>
                    <div className="flex items-center">
                      <span className="text-gray-600 mr-2">₹</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max={order.total}
                        value={refundAmount}
                        onChange={(e) => setRefundAmount(parseFloat(e.target.value) || 0)}
                        className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-1">Maximum: {formatPrice(order.total)}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Reason for Refund</label>
                    <textarea
                      value={refundReason}
                      onChange={(e) => setRefundReason(e.target.value)}
                      placeholder="e.g., Customer requested cancellation"
                      rows="3"
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={refunding}
                      className="flex-1 px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 font-semibold"
                    >
                      {refunding ? 'Processing...' : 'Confirm Refund'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowRefundForm(false);
                        setRefundReason('');
                        setRefundAmount(order.total);
                      }}
                      className="flex-1 px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Invoice Download */}
          <button
            onClick={handleDownloadInvoice}
            disabled={downloadingInvoice}
            className="w-full px-4 py-3 rounded bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50 font-semibold flex items-center justify-center space-x-2"
          >
            <Download className="w-5 h-5" />
            <span>{downloadingInvoice ? 'Downloading...' : 'Download Invoice'}</span>
          </button>
        </div>

        {/* Footer */}
        <div className="border-t p-6 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
