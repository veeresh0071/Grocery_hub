# Quick Start Guide

## 🚀 Starting the App

```bash
npm install      # Install dependencies (already done)
npm run dev      # Start development server
```

The app will open at `http://localhost:5173`

## 📂 Key Files

### Configuration
- `src/constants/config.js` - Currency, app settings
- `src/data/categories.json` - 10 categories
- `src/data/products.json` - 62 products

### Components
- `src/components/Navbar.jsx` - Top navigation
- `src/components/Footer.jsx` - Bottom footer
- `src/components/Layout.jsx` - Page wrapper
- `src/components/ProductCard.jsx` - Product display

### Pages
- `src/pages/HomePage.jsx` - Home page
- `src/pages/ProductsPage.jsx` - All products with filters
- `src/pages/ProductDetailPage.jsx` - Single product details
- `src/pages/CategoryPage.jsx` - Category specific products
- `src/pages/CartPage.jsx` - Shopping cart
- `src/pages/CheckoutPage.jsx` - Order checkout
- `src/pages/LoginPage.jsx` - User login
- `src/pages/RegisterPage.jsx` - User registration
- `src/pages/WishlistPage.jsx` - Saved wishlist items
- `src/pages/OrdersPage.jsx` - Order history
- `src/pages/NotFoundPage.jsx` - 404 page

### State Management
- `src/store/store.js` - Zustand stores (Auth, Cart, Wishlist)

---

## 🛍️ Testing the App

### Test Shopping Flow

1. **Browse Products**
   - Click "Shop Now" or "Products" in navbar
   - See 62 products across 10 categories
   - Products have discounts (25% off on most items)

2. **Filter & Sort**
   - Select category from sidebar
   - Adjust price range slider
   - Sort by price, rating, or newest
   - All filters work in real-time

3. **View Product Details**
   - Click any product
   - See multiple images, full description, rating
   - Add to cart or wishlist
   - Adjust quantity before adding

4. **Add to Cart**
   - Click "Add to Cart" button
   - Cart counter updates in navbar
   - Product persists in cart (uses local storage)

5. **View Cart**
   - Click cart icon in navbar
   - See all items with prices
   - Adjust quantities or remove items
   - See order summary with tax calculation

6. **Checkout**
   - Click "Proceed to Checkout"
   - Fill delivery address
   - Select payment method
   - See order confirmation

7. **Authentication**
   - Click Login/Sign Up in navbar
   - Create account or login
   - User info persists (uses local storage)

8. **Wishlist**
   - Heart icon on products to save
   - View saved items in Wishlist page
   - Add wishlist items directly to cart

---

## 💰 Currency & Pricing

### Current Setup
- Currency: Indian Rupee (₹)
- Example prices:
  - Fresh Tomatoes: ₹45 (MRP ₹60) - 25% off
  - Basmati Rice: ₹450 (MRP ₹600) - 25% off
  - Pressure Cooker: ₹1200 (MRP ₹1800) - 33% off

### Change Currency
Edit `src/constants/config.js`:

```javascript
// From Indian Rupee
export const CURRENCY = {
  symbol: '₹',    // Changed to: '$'
  code: 'INR',    // Changed to: 'USD'
  name: 'Indian Rupee',  // Changed to: 'US Dollar'
};
```

All prices throughout the app will automatically update!

---

## 📊 Data Overview

### 10 Categories
- Fruits & Vegetables (7 products)
- Dairy & Eggs (5 products)
- Bakery (4 products)
- Staples & Grains (7 products)
- Snacks (6 products)
- Beverages (5 products)
- Personal Care (6 products)
- Household & Cleaning (6 products)
- Baby Care (6 products)
- Kitchen & Home Essentials (11 products)

### 62 Products Total
- Real brand names (Amul, Britannia, Lays, etc.)
- Multiple price points (₹30 - ₹5000)
- Realistic descriptions and units
- Ratings from 4.2 to 4.9 stars
- 100+ reviews per product average

---

## 🎨 Styling Reference

### Colors
- **Primary Green**: Used for buttons, links, main actions
- **Accent Orange**: Used for highlights, discounts, secondary actions
- **Gray**: Used for text, backgrounds, borders

### Component Classes
- `.btn-primary` - Green action button
- `.btn-secondary` - Gray outlined button
- `.btn-accent` - Orange action button
- `.card` - White rounded container with shadow
- `.input-field` - Styled input/select

---

## 🔄 State Management (Zustand)

### Auth Store
```javascript
import { useAuthStore } from '../store/store';

const { user, isAuthenticated, login, logout, register } = useAuthStore();
```

### Cart Store
```javascript
import { useCartStore } from '../store/store';

const { items, addItem, removeItem, updateQuantity, getTotalPrice } = useCartStore();
```

### Wishlist Store
```javascript
import { useWishlistStore } from '../store/store';

const { items, addItem, removeItem, toggleItem, isInWishlist } = useWishlistStore();
```

All stores persist data to localStorage automatically.

---

## 📱 Responsive Design

- **Mobile** (< 640px): Single column, hamburger menu, stacked layout
- **Tablet** (640px - 1024px): 2 columns, responsive sidebar
- **Desktop** (> 1024px): 4 columns, full featured layout

Test by resizing browser window or using device emulation (F12).

---

## 🔗 Routing

| Route | Purpose |
|-------|---------|
| `/` | Home with categories and featured products |
| `/products` | All products with filters |
| `/category/:slug` | Products in specific category |
| `/product/:id` | Product detail page |
| `/cart` | Shopping cart |
| `/checkout` | Checkout and payment |
| `/login` | User login |
| `/register` | User registration |
| `/wishlist` | Saved wishlist items |
| `/orders` | Order history |
| `/*` | 404 Not Found page |

---

## 📦 Build & Deploy

### Build for Production
```bash
npm run build      # Creates optimized production build
npm run preview    # Preview production build locally
```

### Files Generated
- `dist/index.html`
- `dist/assets/[name].[hash].js`
- `dist/assets/[name].[hash].css`

---

## ✨ Next Steps

### To Enhance the App:

1. **Connect Backend**
   - Replace `products.json` with API calls
   - Connect authentication to real server

2. **Add Features**
   - Search functionality
   - Product reviews/comments
   - User profile management
   - Order tracking
   - Coupon codes

3. **Performance**
   - Add image lazy loading
   - Implement pagination
   - Add code splitting with React.lazy

4. **Testing**
   - Unit tests with Vitest
   - E2E tests with Cypress
   - Accessibility testing

---

## 🐛 Troubleshooting

### App not updating?
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server (`npm run dev`)

### Styles not showing?
- Check Tailwind CSS is built properly
- Verify `src/index.css` is imported in `src/main.jsx`

### Images not loading?
- Check internet connection (images from Unsplash)
- Verify image URLs are correct in JSON files

### Cart/Wishlist not persisting?
- Check localStorage is enabled in browser
- Look for browser console errors (F12)

---

## 📝 Demo Credentials

- **Email**: Any email address
- **Password**: Any password
- Note: This is mock authentication for demo purposes

---

**Happy shopping! 🛒**
