# GroceryHub Frontend - Backend Integration Guide

This guide explains how the React frontend is connected to the Node.js/Express backend API.

## Setup

### 1. Install Dependencies

```bash
npm install
```

This includes `axios` for API calls.

### 2. Configure Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

The API endpoint is configured via:
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## API Service Layer

Located in `src/services/`, each service module handles a specific domain:

### Authentication Service (`src/services/authService.js`)

```javascript
import { authService } from '../services/authService';

// Register
await authService.register({ name, email, password });

// Login
const response = await authService.login({ email, password });
// Token automatically saved to localStorage

// Get profile
await authService.getProfile();

// Check auth status
authService.isAuthenticated();

// Logout
authService.logout();
```

### Product Service (`src/services/productService.js`)

```javascript
import { productService } from '../services/productService';

// Get all products with filters
await productService.getAllProducts({
  category: 'fruits-vegetables',
  minPrice: 10,
  maxPrice: 100,
  limit: 20,
  offset: 0
});

// Get single product
await productService.getProductById(productId);

// Search products
await productService.searchProducts('apple', {
  category: 'fruits-vegetables'
});

// Get products by category
await productService.getProductsByCategory('dairy-eggs');
```

### Category Service (`src/services/categoryService.js`)

```javascript
import { categoryService } from '../services/categoryService';

// Get all categories
await categoryService.getAllCategories();

// Get category by slug
await categoryService.getCategoryBySlug('fruits-vegetables');
```

### Order Service (`src/services/orderService.js`)

```javascript
import { orderService } from '../services/orderService';

// Create order
await orderService.createOrder({
  items: [...],
  address_id: '...',
  delivery_slot: '10:00 AM - 1:00 PM',
  payment_method: 'cod',
  subtotal: 500,
  delivery_fee: 40,
  tax: 25,
  total: 565
});

// Get user's orders
await orderService.getUserOrders();

// Get order details
await orderService.getOrderById(orderId);

// Cancel order
await orderService.cancelOrder(orderId);
```

### Wishlist Service (`src/services/wishlistService.js`)

```javascript
import { wishlistService } from '../services/wishlistService';

// Get wishlist
await wishlistService.getWishlist();

// Add to wishlist
await wishlistService.addToWishlist(productId);

// Remove from wishlist
await wishlistService.removeFromWishlist(productId);

// Check if in wishlist
await wishlistService.checkWishlist(productId);
```

### Address Service (`src/services/addressService.js`)

```javascript
import { addressService } from '../services/addressService';

// Get addresses
await addressService.getAddresses();

// Add address
await addressService.addAddress({
  label: 'Home',
  address: '123 Main St',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560001'
});

// Update address
await addressService.updateAddress(addressId, { ... });

// Delete address
await addressService.deleteAddress(addressId);
```

## Using Services in Components

### Example: Login Page

```javascript
import { authService } from '../services/authService';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const { login: storeLogin } = useAuthStore();

  const handleLogin = async (email, password) => {
    try {
      const response = await authService.login({ email, password });
      storeLogin(response.user.id, response.user.email, response.user.name);
      // Navigate to home
    } catch (error) {
      console.error('Login failed:', error.message);
    }
  };

  // ... component code
}
```

### Example: Products Page

```javascript
import { productService } from '../services/productService';
import { useEffect, useState } from 'react';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const response = await productService.getAllProducts({
          limit: 20,
          offset: 0
        });
        setProducts(response.products);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // ... component code
}
```

### Example: Checkout with Order Creation

```javascript
import { orderService } from '../services/orderService';
import { useCartStore } from '../store/store';

async function handlePlaceOrder() {
  try {
    const { items, getTotalPrice } = useCartStore();
    
    const response = await orderService.createOrder({
      items,
      address_id: selectedAddress.id,
      delivery_slot: selectedSlot.time,
      payment_method: paymentMethod,
      subtotal: getTotalPrice(),
      delivery_fee: 40,
      tax: getTotalPrice() * 0.05,
      total: finalTotal
    });

    // Clear cart and redirect
    useCartStore.getState().clearCart();
    navigate(`/order-success/${response.order.id}`);
  } catch (error) {
    console.error('Order creation failed:', error);
  }
}
```

## Authentication Flow

1. **Register/Login** - API returns JWT token
2. **Token Storage** - Token saved to `localStorage` automatically
3. **API Requests** - Token included in `Authorization: Bearer <token>` header automatically
4. **Token Expiry** - Tokens expire in 7 days (configurable on backend)
5. **Logout** - Token removed from localStorage

The axios interceptor handles token injection automatically for all requests.

## Error Handling

All API calls reject with an Error object:

```javascript
try {
  await productService.getProductById(id);
} catch (error) {
  console.error(error.message); // Error message from server
}
```

The axios interceptor extracts error messages from server responses.

## Integrating Mock Data with API

### Before (Mock Data):
```javascript
import products from '../data/products.json';
```

### After (API):
```javascript
import { productService } from '../services/productService';

const response = await productService.getAllProducts();
const products = response.products;
```

## Migration Checklist

- [ ] Backend server running on `http://localhost:5000`
- [ ] `.env` configured with `VITE_API_BASE_URL`
- [ ] Database initialized with schema
- [ ] Update LoginPage to use `authService`
- [ ] Update HomePage to use `productService`
- [ ] Update ProductsPage to use `productService` with filters
- [ ] Update ProductDetailPage to use `productService`
- [ ] Update CartPage to stay with local state
- [ ] Update CheckoutPage to use `orderService`
- [ ] Update OrderSuccessPage to fetch order via `orderService`
- [ ] Update OrdersPage to use `orderService`
- [ ] Update WishlistPage to use `wishlistService`
- [ ] Update CategoryPage to use `categoryService` and `productService`

## Common Issues

### API Connection Error

**Problem**: "Failed to fetch from API"

**Solution**: 
- Ensure backend is running: `npm run dev` in `grocery-api/`
- Check `VITE_API_BASE_URL` in `.env`
- Verify no CORS errors in browser console

### Authentication Token Issues

**Problem**: "Invalid or expired token"

**Solution**:
- Clear browser localStorage and re-login
- Ensure `JWT_SECRET` matches between frontend/backend
- Check token expiry time

### Database Errors

**Problem**: "Database query error"

**Solution**:
- Run database schema setup: `src/db/schema.sql`
- Verify SQL Server credentials in backend `.env`
- Check database exists: `GroceryDB`

## Testing API Endpoints

Use Postman or curl to test endpoints:

```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Get products
curl http://localhost:5000/api/v1/products?limit=10
```

## Next Steps

1. Start the backend server
2. Run the frontend development server
3. Test authentication flow
4. Migrate pages one by one to use API services
5. Test full end-to-end flow
