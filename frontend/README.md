# GroceryHub - Modern E-Commerce Web App

A fully responsive grocery and daily essentials e-commerce web application built with React 18, Vite, and Tailwind CSS.

## 🚀 Features

- **Fast & Responsive Design**: Mobile-first approach with full responsive support
- **Product Catalog**: Browse products by categories with filtering and sorting
- **Shopping Cart**: Add/remove items, adjust quantities, persistent storage
- **Wishlist**: Save favorite items for later
- **User Authentication**: Login/Register with persistent sessions
- **Checkout System**: Complete checkout flow with order placement
- **Product Details**: Detailed product pages with ratings and reviews
- **Modern UI**: Custom Tailwind theme with green primary and orange accent colors

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS v3 with custom theme
- **Routing**: React Router v6
- **State Management**: Zustand (with persist middleware)
- **Icons**: Lucide React
- **Data**: Mock JSON files (ready for backend integration)

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout.jsx      # Main layout wrapper
│   ├── Navbar.jsx      # Navigation bar
│   ├── Footer.jsx      # Footer
│   └── ProductCard.jsx # Product card component
├── pages/              # Page components
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── CategoryPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── OrdersPage.jsx
│   ├── WishlistPage.jsx
│   └── NotFoundPage.jsx
├── store/              # Zustand state management
│   └── store.js        # Auth, Cart, Wishlist stores
├── data/               # Mock data
│   ├── categories.json
│   └── products.json
├── App.jsx             # Main app component with routes
├── main.jsx            # Entry point
└── index.css           # Tailwind and global styles
```

## 🎨 Tailwind Theme Configuration

**Primary Color**: Green (#16a34a family)
- Used for buttons, links, and primary actions

**Accent Color**: Orange (#f97316 family)
- Used for highlights, discounts, and secondary actions

**Typography**: Inter font
- Loaded from rsms.me/inter/inter.css

## 📦 Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm build
   ```

4. **Preview Production Build**
   ```bash
   npm preview
   ```

## 🗺️ Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with featured products |
| `/products` | All products with filters & sorting |
| `/category/:slug` | Products by category |
| `/product/:id` | Product detail page |
| `/cart` | Shopping cart |
| `/checkout` | Checkout & order placement |
| `/login` | User login |
| `/register` | User registration |
| `/orders` | User's orders |
| `/wishlist` | Saved wishlist items |
| `/*` | 404 Not found page |

## 🔑 Key Features

### State Management
- **Auth Store**: User authentication, login/logout
- **Cart Store**: Add/remove items, quantity management, persistent storage
- **Wishlist Store**: Save/remove wishlist items, persistent storage

### Components
- **ProductCard**: Reusable product display with add to cart and wishlist
- **Layout**: Main layout with sticky navbar, main content, and footer
- **Navbar**: Responsive navigation with mobile menu, cart counter
- **Footer**: Company info, quick links, newsletter signup

### Pages
- **Home**: Hero section, benefits, categories, featured products
- **Products**: Full product listing with filters (category, price, rating)
- **Product Detail**: Full product info, quantity selector, wishlist option
- **Cart**: View items, adjust quantities, order summary
- **Checkout**: Delivery address, payment method selection, order confirmation
- **Auth**: Login and registration forms with validation
- **Orders**: View placed orders (demo feature)
- **Wishlist**: View saved items

## 💾 Mock Data

The app uses JSON files for mock data:
- **categories.json**: 8 grocery categories with icons
- **products.json**: 16 sample products with pricing, ratings, and descriptions

Ready for backend integration by replacing JSON imports with API calls.

## 🎯 Responsive Design

- **Mobile First**: Designed for mobile, enhanced for desktop
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Touch Friendly**: Large buttons and inputs for mobile
- **Adaptive Layouts**: Sidebar filters hide on mobile, cart summary adapts

## 🔐 Authentication

Demo credentials:
- Use any email and password combination to login
- Sessions persist using Zustand persist middleware
- Logout clears the session

## 🛒 Shopping Flow

1. Browse products by category or search
2. View product details and ratings
3. Add items to cart with quantity
4. Review cart and adjust quantities
5. Proceed to checkout
6. Fill delivery address and select payment method
7. Place order
8. See order confirmation

## 📱 Features by Screen Size

**Mobile (< 640px)**
- Hamburger menu
- Full-width product grid (1 column)
- Simplified navigation
- Stacked checkout form

**Tablet (640px - 1024px)**
- 2-column product grid
- Responsive sidebar
- Optimized spacing

**Desktop (> 1024px)**
- 4-column product grid
- Sticky sidebar filters
- Full navigation menu
- Multi-column checkout

## 🚀 Next Steps

To enhance the app further:

1. **Backend Integration**
   - Replace mock data with API calls
   - Implement real authentication
   - Connect to actual payment gateway

2. **Additional Features**
   - Search functionality
   - Product reviews and ratings
   - User profile management
   - Order tracking
   - Coupon/discount codes
   - Multiple payment methods

3. **Performance**
   - Add React.lazy for code splitting
   - Implement image optimization
   - Cache strategies

4. **Testing**
   - Unit tests with Vitest
   - Integration tests
   - E2E tests with Cypress

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ using React, Vite, and Tailwind CSS**
