# Mock Data Usage Examples

## 🔧 Common Use Cases

### 1. Display All Products

```javascript
import products from '../data/products.json';
import { CURRENCY } from '../constants/config';

export function AllProducts() {
  return (
    <div className="grid grid-cols-4 gap-6">
      {products.map(product => (
        <div key={product.id} className="card p-4">
          <img src={product.images[0]} alt={product.name} />
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <div className="flex justify-between">
            <span className="font-bold">{CURRENCY.symbol}{product.price}</span>
            <span className="line-through text-gray-500">{CURRENCY.symbol}{product.mrp}</span>
          </div>
          <span className="text-xs">{product.unit}</span>
        </div>
      ))}
    </div>
  );
}
```

---

### 2. Filter by Category

```javascript
import products from '../data/products.json';

export function CategoryProducts({ categorySlug }) {
  const categoryProducts = products.filter(
    product => product.category === categorySlug
  );

  return (
    <div>
      <h2>Found {categoryProducts.length} products</h2>
      {/* Display categoryProducts */}
    </div>
  );
}
```

---

### 3. Calculate Discount

```javascript
import { CURRENCY } from '../constants/config';

export function ProductDiscount({ product }) {
  const discountPercent = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );
  const discountAmount = product.mrp - product.price;

  return (
    <div>
      <span className="bg-red-500 text-white px-2 py-1">
        {discountPercent}% OFF
      </span>
      <p>Save {CURRENCY.symbol}{discountAmount}</p>
    </div>
  );
}
```

---

### 4. Display Product Rating

```javascript
import { Star } from 'lucide-react';

export function ProductRating({ product }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < Math.round(product.rating) ? 'fill-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>
      <span className="text-sm text-gray-600">
        {product.rating} ({product.reviewCount} reviews)
      </span>
    </div>
  );
}
```

---

### 5. Sort Products

```javascript
import products from '../data/products.json';

// Sort by price (low to high)
const byPriceLow = [...products].sort((a, b) => a.price - b.price);

// Sort by price (high to low)
const byPriceHigh = [...products].sort((a, b) => b.price - a.price);

// Sort by rating
const byRating = [...products].sort((a, b) => b.rating - a.rating);

// Sort by most reviewed
const byReviews = [...products].sort((a, b) => b.reviewCount - a.reviewCount);

// Sort by discount
const byDiscount = [...products].sort((a, b) => {
  const discountA = ((a.mrp - a.price) / a.mrp) * 100;
  const discountB = ((b.mrp - b.price) / b.mrp) * 100;
  return discountB - discountA;
});
```

---

### 6. Filter by Price Range

```javascript
import products from '../data/products.json';

export function FilterByPrice({ minPrice, maxPrice }) {
  const filtered = products.filter(
    product => product.price >= minPrice && product.price <= maxPrice
  );

  return (
    <div>
      <h2>Products between {CURRENCY.symbol}{minPrice} - {CURRENCY.symbol}{maxPrice}</h2>
      {/* Display filtered */}
    </div>
  );
}
```

---

### 7. Search by Product Name

```javascript
import products from '../data/products.json';

export function SearchProducts({ searchTerm }) {
  const results = products.filter(
    product => product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h2>Search results for "{searchTerm}" ({results.length})</h2>
      {/* Display results */}
    </div>
  );
}
```

---

### 8. Filter by Brand

```javascript
import products from '../data/products.json';

export function GetBrands() {
  const brands = [...new Set(products.map(p => p.brand))];
  return brands; // Returns unique brand list
}

export function FilterByBrand({ brandName }) {
  const filtered = products.filter(product => product.brand === brandName);
  return filtered;
}
```

---

### 9. Get Featured Products

```javascript
import products from '../data/products.json';

// Top rated products
const topRated = products
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 10);

// Most reviewed
const mostReviewed = products
  .sort((a, b) => b.reviewCount - a.reviewCount)
  .slice(0, 10);

// Best discounts
const bestDiscounts = products
  .sort((a, b) => {
    const discountA = ((a.mrp - a.price) / a.mrp) * 100;
    const discountB = ((b.mrp - b.price) / b.mrp) * 100;
    return discountB - discountA;
  })
  .slice(0, 10);
```

---

### 10. Product by ID

```javascript
import products from '../data/products.json';

export function GetProductById(productId) {
  return products.find(product => product.id === productId);
}

export function ProductPage({ productId }) {
  const product = GetProductById(productId);
  
  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <div className="flex gap-4">
        {product.images.map((img, i) => (
          <img key={i} src={img} alt={`${product.name} ${i}`} />
        ))}
      </div>
      <p>{product.description}</p>
      <div>
        <span>{CURRENCY.symbol}{product.price}</span>
        <span>{CURRENCY.symbol}{product.mrp}</span>
      </div>
    </div>
  );
}
```

---

### 11. Display Categories

```javascript
import categories from '../data/categories.json';

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-5 gap-4">
      {categories.map(category => (
        <div key={category.id} className="card text-center cursor-pointer p-4">
          <div className="text-5xl mb-2">{category.icon}</div>
          <h3 className="font-bold">{category.name}</h3>
          <p className="text-sm text-gray-600">{category.description}</p>
        </div>
      ))}
    </div>
  );
}
```

---

### 12. Add to Cart (with Zustand)

```javascript
import { useCartStore } from '../store/store';
import products from '../data/products.json';

export function AddProductToCart({ productId, quantity = 1 }) {
  const { addItem } = useCartStore();
  const product = products.find(p => p.id === productId);

  const handleAddToCart = () => {
    addItem(product, quantity);
    // Shows notification: "Added to cart!"
  };

  return (
    <button onClick={handleAddToCart}>
      Add {quantity} to Cart
    </button>
  );
}
```

---

### 13. Display Cart Summary

```javascript
import { useCartStore } from '../store/store';
import { CURRENCY } from '../constants/config';

export function CartSummary() {
  const { items, getTotalPrice } = useCartStore();
  const subtotal = getTotalPrice();
  const tax = subtotal * APP_CONFIG.taxRate;
  const total = subtotal + tax;

  return (
    <div>
      <h2>Order Summary</h2>
      <div>
        <span>Subtotal:</span>
        <span>{CURRENCY.symbol}{subtotal.toFixed(2)}</span>
      </div>
      <div>
        <span>Tax (5%):</span>
        <span>{CURRENCY.symbol}{tax.toFixed(2)}</span>
      </div>
      <div className="font-bold">
        <span>Total:</span>
        <span>{CURRENCY.symbol}{total.toFixed(2)}</span>
      </div>
    </div>
  );
}
```

---

### 14. Wishlist Management

```javascript
import { useWishlistStore } from '../store/store';
import products from '../data/products.json';

export function ProductWithWishlist({ productId }) {
  const { toggleItem, isInWishlist } = useWishlistStore();
  const product = products.find(p => p.id === productId);
  const inWishlist = isInWishlist(productId);

  return (
    <div>
      <h3>{product.name}</h3>
      <button
        onClick={() => toggleItem(product)}
        className={inWishlist ? 'bg-red-500' : 'bg-gray-300'}
      >
        {inWishlist ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
      </button>
    </div>
  );
}
```

---

### 15. Statistics Dashboard

```javascript
import products from '../data/products.json';
import categories from '../data/categories.json';

export function Stats() {
  const avgPrice = (products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(2);
  const avgRating = (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(2);
  const avgDiscount = (
    products.reduce((sum, p) => sum + ((p.mrp - p.price) / p.mrp) * 100, 0) / 
    products.length
  ).toFixed(1);

  return (
    <div>
      <div>
        <h3>Categories</h3>
        <p>{categories.length}</p>
      </div>
      <div>
        <h3>Products</h3>
        <p>{products.length}</p>
      </div>
      <div>
        <h3>Average Price</h3>
        <p>{CURRENCY.symbol}{avgPrice}</p>
      </div>
      <div>
        <h3>Average Rating</h3>
        <p>{avgRating}⭐</p>
      </div>
      <div>
        <h3>Average Discount</h3>
        <p>{avgDiscount}%</p>
      </div>
    </div>
  );
}
```

---

## 🔄 Working with Multiple Properties

### Complete Product Card Component

```javascript
import { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../store/store';
import { CURRENCY } from '../constants/config';

export function CompleteProductCard({ product }) {
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const [quantity, setQuantity] = useState(1);

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const isInWishlistNow = isInWishlist(product.id);

  return (
    <div className="card p-4 space-y-3">
      {/* Image */}
      <div className="relative">
        <img src={product.images[0]} alt={product.name} className="w-full h-48 object-cover rounded" />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded">
            {discount}% OFF
          </div>
        )}
        <button
          onClick={() => toggleItem(product)}
          className="absolute top-2 left-2 p-2 bg-white rounded-full"
        >
          <Heart size={20} className={isInWishlistNow ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
        </button>
      </div>

      {/* Info */}
      <div>
        <span className="text-xs text-gray-500">{product.brand}</span>
        <h3 className="font-bold">{product.name}</h3>
        <p className="text-xs text-gray-600 line-clamp-2">{product.description}</p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1">
        <span className="text-sm font-bold">{product.rating}⭐</span>
        <span className="text-xs text-gray-500">({product.reviewCount})</span>
      </div>

      {/* Price */}
      <div className="flex gap-2 items-baseline">
        <span className="font-bold text-lg">{CURRENCY.symbol}{product.price}</span>
        <span className="line-through text-gray-500 text-sm">{CURRENCY.symbol}{product.mrp}</span>
      </div>

      {/* Unit */}
      <span className="text-xs text-gray-600">{product.unit}</span>

      {/* Tags */}
      <div className="flex gap-1 flex-wrap">
        {product.tags.slice(0, 2).map(tag => (
          <span key={tag} className="text-xs bg-gray-100 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      {/* Add to Cart */}
      <div className="flex gap-2">
        <div className="flex border rounded">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-2">−</button>
          <input type="number" value={quantity} className="w-8 text-center border-x" readOnly />
          <button onClick={() => setQuantity(quantity + 1)} className="px-2">+</button>
        </div>
        <button
          onClick={() => addItem(product, quantity)}
          className="flex-1 bg-green-600 text-white rounded flex items-center justify-center gap-2"
        >
          <ShoppingCart size={18} />
          Add
        </button>
      </div>

      {/* Stock */}
      <div className={`text-xs font-bold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
        {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
      </div>
    </div>
  );
}
```

---

## 📚 Data Reference Quick Links

| Task | Use This |
|------|----------|
| Get all products | `import products from '../data/products.json'` |
| Get all categories | `import categories from '../data/categories.json'` |
| Currency symbol | `import { CURRENCY } from '../constants/config'` |
| Use cart | `import { useCartStore }` from '../store/store' |
| Use wishlist | `import { useWishlistStore }` from '../store/store' |
| Discount calc | `((mrp - price) / mrp) * 100` |
| Product by ID | `products.find(p => p.id === id)` |
| By category | `products.filter(p => p.category === slug)` |
| By brand | `products.filter(p => p.brand === name)` |
| By price | `products.filter(p => p.price >= min && p.price <= max)` |
| Get brands | `[...new Set(products.map(p => p.brand))]` |
| Get tags | `[...new Set(products.flatMap(p => p.tags))]` |

---

**Happy coding! 🚀**
