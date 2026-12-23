import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut,
  ChevronRight,
  User,
  MapPin,
  CreditCard,
  Heart,
  Clock,
  Edit2,
  Save,
  X,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/store';
import { useToastStore } from '../store/toastStore';
import { userService } from '../services/userService';
import { orderService } from '../services/orderService';
import { formatPrice } from '../utils/format';

export default function AccountPage() {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuthStore();
  const { clearCart } = useCartStore();
  const { addToast } = useToastStore();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [editFormData, setEditFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  // Load data on mount
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    loadAccountData();
  }, [user]);

  const loadAccountData = async () => {
    try {
      setLoading(true);
      
      // Load orders
      const ordersRes = await orderService.getUserOrders();
      setOrders(ordersRes.orders || []);

      // Load addresses
      const addressesRes = await userService.getSavedAddresses();
      setAddresses(addressesRes.addresses || []);

      // Update form data with current user info
      setEditFormData({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
      });
    } catch (error) {
      console.error('Failed to load account data:', error);
      addToast('Failed to load account information', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    clearCart();
    logout();
    navigate('/');
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveProfile = async () => {
    try {
      // Validate phone
      if (editFormData.phone && editFormData.phone.length !== 10) {
        addToast('Phone number must be 10 digits', 'error');
        return;
      }

      await userService.updateUserProfile({
        name: editFormData.name,
        phone: editFormData.phone,
      });

      updateProfile(editFormData);
      setIsEditingProfile(false);
      addToast('Profile updated successfully', 'success');
    } catch (error) {
      console.error('Failed to update profile:', error);
      addToast(error.message || 'Failed to update profile', 'error');
    }
  };

  const handleDeleteAddress = async (addressId) => {
    if (!window.confirm('Are you sure you want to delete this address?')) return;

    try {
      await userService.deleteAddress(addressId);
      setAddresses(addresses.filter(a => a.id !== addressId));
      addToast('Address deleted successfully', 'success');
    } catch (error) {
      console.error('Failed to delete address:', error);
      addToast('Failed to delete address', 'error');
    }
  };

  const handleSetDefaultAddress = async (addressId) => {
    try {
      await userService.setDefaultAddress(addressId);
      setAddresses(addresses.map(a => ({
        ...a,
        is_default: a.id === addressId ? 1 : 0,
      })));
      addToast('Default address updated', 'success');
    } catch (error) {
      console.error('Failed to set default address:', error);
      addToast('Failed to set default address', 'error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
        <p className="text-gray-600 mt-2">Manage your profile, orders, and preferences</p>
      </div>

      {/* Account Overview Card */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-primary-600">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                <User className="w-8 h-8 text-primary-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                <p className="text-gray-600">{user.email}</p>
                {user.phone && <p className="text-gray-600">{user.phone}</p>}
              </div>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('profile')}
            className="text-primary-600 hover:text-primary-700 font-semibold flex items-center space-x-1"
          >
            <Edit2 className="w-4 h-4" />
            <span>Edit</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-600">{orders.length}</p>
            <p className="text-sm text-gray-600">Total Orders</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-600">{addresses.length}</p>
            <p className="text-sm text-gray-600">Saved Addresses</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-600">Member</p>
            <p className="text-sm text-gray-600">Since {new Date(user.created_at || Date.now()).getFullYear()}</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex space-x-4 mb-8 border-b border-gray-200 overflow-x-auto">
        {[
          { id: 'overview', label: 'Overview', icon: '📋' },
          { id: 'orders', label: 'Orders', icon: '📦' },
          { id: 'profile', label: 'Profile', icon: '👤' },
          { id: 'addresses', label: 'Addresses', icon: '📍' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-4 px-6 font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Account Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Your Orders',
                desc: 'View and track your orders',
                icon: Clock,
                action: () => setActiveTab('orders'),
              },
              {
                title: 'Edit Profile',
                desc: 'Update your personal information',
                icon: Edit2,
                action: () => setActiveTab('profile'),
              },
              {
                title: 'Saved Addresses',
                desc: 'Manage delivery addresses',
                icon: MapPin,
                action: () => setActiveTab('addresses'),
              },
              {
                title: 'Your Wishlist',
                desc: 'View items you saved',
                icon: Heart,
                action: () => navigate('/wishlist'),
              },
              {
                title: 'Payment Methods',
                desc: 'Manage your payment options',
                icon: CreditCard,
                action: () => setActiveTab('profile'),
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  onClick={item.action}
                  className="card p-6 text-left hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <Icon className="w-6 h-6 text-primary-600 mb-3" />
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Orders</h2>
          {loading ? (
            <div className="card p-12 text-center">
              <p className="text-gray-600">Loading orders...</p>
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-4">
              {orders.map((order) => (
                <button
                  key={order.id}
                  onClick={() => navigate(`/order-success/${order.id}`)}
                  className="card p-6 cursor-pointer hover:shadow-lg transition-shadow text-left w-full"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Order ID</p>
                      <p className="font-semibold text-lg">{order.order_number}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'delivered'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'placed'
                          ? 'bg-blue-100 text-blue-800'
                          : order.status === 'cancelled'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-b">
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-medium">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Items</p>
                      <p className="font-medium">-</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total</p>
                      <p className="font-medium text-primary-600">{formatPrice(order.total)}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <p className="text-sm text-gray-600">
                      {order.delivery_slot || 'Delivery slot not set'}
                    </p>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="card p-12 text-center">
              <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-4">No orders yet</p>
              <button
                onClick={() => navigate('/products')}
                className="btn-primary"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Edit Profile</h2>
            {isEditingProfile && (
              <button
                onClick={() => {
                  setEditFormData({
                    name: user.name,
                    email: user.email,
                    phone: user.phone || '',
                  });
                  setIsEditingProfile(false);
                }}
                className="text-gray-600 hover:text-gray-900"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>

          {!isEditingProfile ? (
            <div className="card p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Full Name</p>
                <p className="text-lg font-medium text-gray-900">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="text-lg font-medium text-gray-900">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone</p>
                <p className="text-lg font-medium text-gray-900">{user.phone || 'Not provided'}</p>
              </div>
              <button
                onClick={() => setIsEditingProfile(true)}
                className="w-full mt-6 btn-primary flex items-center justify-center space-x-2"
              >
                <Edit2 className="w-5 h-5" />
                <span>Edit Profile</span>
              </button>
            </div>
          ) : (
            <div className="card p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={editFormData.name}
                  onChange={handleEditChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={editFormData.email}
                  onChange={handleEditChange}
                  disabled
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                />
                <p className="text-xs text-gray-600 mt-1">Email cannot be changed</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={editFormData.phone}
                  onChange={handleEditChange}
                  placeholder="10-digit phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSaveProfile}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>Save Changes</span>
                </button>
                <button
                  onClick={() => setIsEditingProfile(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Addresses Tab */}
      {activeTab === 'addresses' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Saved Addresses</h2>
            <button
              onClick={() => navigate('/checkout')}
              className="btn-primary text-sm"
            >
              Add Address
            </button>
          </div>

          {loading ? (
            <div className="card p-12 text-center">
              <p className="text-gray-600">Loading addresses...</p>
            </div>
          ) : addresses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className={`card p-6 border-2 ${
                    address.is_default ? 'border-primary-600' : 'border-gray-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <p className="font-semibold text-gray-900">{address.label}</p>
                    {address.is_default ? (
                      <span className="bg-primary-100 text-primary-700 text-xs font-semibold px-2 py-1 rounded">
                        Default
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetDefaultAddress(address.id)}
                        className="text-xs font-semibold text-gray-600 hover:text-primary-600"
                      >
                        Set as default
                      </button>
                    )}
                  </div>
                  <p className="text-gray-700 text-sm mb-2">{address.address}</p>
                  <p className="text-gray-700 text-sm">
                    {address.city}, {address.state} {address.pincode}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 text-sm border border-primary-600 text-primary-600 py-2 rounded-lg hover:bg-primary-50">
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteAddress(address.id)}
                      className="flex-1 text-sm border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card p-12 text-center">
              <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-4">No saved addresses</p>
              <button
                onClick={() => navigate('/checkout')}
                className="btn-primary"
              >
                Add First Address
              </button>
            </div>
          )}
        </div>
      )}

      {/* Logout Button */}
      <div className="mt-12 pt-8 border-t">
        <button
          onClick={handleLogout}
          className="w-full px-6 py-3 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-semibold flex items-center justify-center space-x-2 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
