import { Link } from 'react-router-dom';
import {
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Tag,
  Truck,
  TrendingUp,
} from 'lucide-react';
import { useAdminStore } from '../store/adminStore';

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3, path: '/admin' },
  { id: 'products', label: 'Products', icon: Package, path: '/admin/products' },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
  { id: 'customers', label: 'Customers', icon: Users, path: '/admin/customers' },
  { id: 'coupons', label: 'Coupons', icon: Tag, path: '/admin/coupons' },
  { id: 'inventory', label: 'Inventory', icon: TrendingUp, path: '/admin/inventory' },
  { id: 'delivery', label: 'Delivery', icon: Truck, path: '/admin/delivery' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' },
];

export default function AdminSidebar() {
  const { sidebarOpen, currentPage, setCurrentPage, adminDarkMode } = useAdminStore();

  return (
    <div
      className={`${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ${
        adminDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      } border-r flex flex-col`}
    >
      {/* Logo */}
      <div className={`flex items-center justify-center py-6 ${
        sidebarOpen ? 'space-x-3' : ''
      }`}>
        <div className="text-2xl">🛒</div>
        {sidebarOpen && <span className="text-xl font-bold text-primary-600">Hub</span>}
      </div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-2 px-3">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <Link
              key={item.id}
              to={item.path}
              onClick={() => setCurrentPage(item.id)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? adminDarkMode
                    ? 'bg-primary-600 text-white'
                    : 'bg-primary-100 text-primary-600'
                  : adminDarkMode
                  ? 'hover:bg-gray-700 text-gray-300'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={`p-4 border-t ${
        adminDarkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        {sidebarOpen && (
          <p className="text-xs text-gray-500 text-center">
            Admin Panel v1.0
          </p>
        )}
      </div>
    </div>
  );
}
