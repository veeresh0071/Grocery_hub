# Mock Data Structure & Configuration

## 📋 Categories (10)

Located in `src/data/categories.json`

Each category has:
- `id`: Unique identifier
- `name`: Full category name
- `slug`: URL-friendly slug
- `icon`: Emoji icon for display
- `image`: Unsplash image URL
- `description`: Category description

**Categories:**
1. Fruits & Vegetables
2. Dairy & Eggs
3. Bakery
4. Staples & Grains
5. Snacks
6. Beverages
7. Personal Care
8. Household & Cleaning
9. Baby Care
10. Kitchen & Home Essentials

---

## 🛍️ Products (62)

Located in `src/data/products.json`

Each product has:

```javascript
{
  "id": "1",                                    // Unique product ID
  "name": "Fresh Tomatoes",                     // Product name
  "slug": "fresh-tomatoes",                     // URL-friendly slug
  "category": "fruits-vegetables",              // Category slug
  "brand": "Local Fresh",                       // Brand name
  "price": 45,                                  // Current selling price
  "mrp": 60,                                    // Maximum Retail Price
  "unit": "per kg",                             // Unit of measurement
  "images": [                                   // Array of product images
    "https://images.unsplash.com/...",
    "https://images.unsplash.com/..."
  ],
  "description": "Ripe, juicy red tomatoes...", // Product description
  "rating": 4.5,                                // Average rating (0-5)
  "reviewCount": 342,                           // Number of reviews
  "inStock": true,                              // Stock status
  "tags": ["organic", "fresh", "local"]         // Product tags
}
```

### Price Calculation

**Discount Percentage:**
```javascript
discount = ((mrp - price) / mrp) * 100
```

**Examples:**
- Product with price: 45, mrp: 60 = 25% discount
- Product with price: 120, mrp: 160 = 25% discount

### Product Distribution by Category

| Category | Count |
|----------|-------|
| Fruits & Vegetables | 7 |
| Dairy & Eggs | 5 |
| Bakery | 4 |
| Staples & Grains | 7 |
| Snacks | 6 |
| Beverages | 5 |
| Personal Care | 6 |
| Household & Cleaning | 6 |
| Baby Care | 6 |
| Kitchen & Home Essentials | 11 |
| **Total** | **62** |

---

## 💱 Currency Configuration

Located in `src/constants/config.js`

```javascript
export const CURRENCY = {
  symbol: '₹',
  code: 'INR',
  name: 'Indian Rupee',
};

export const APP_CONFIG = {
  appName: 'GroceryHub',
  taxRate: 0.05,           // 5% tax
  deliveryFee: 0,          // Free delivery
  deliveryTime: '30 minutes',
  minOrderValue: 0,
};
```

### How to Change Currency

To use a different currency, update `src/constants/config.js`:

```javascript
export const CURRENCY = {
  symbol: '$',              // Change symbol
  code: 'USD',              // Change code
  name: 'US Dollar',        // Change name
};
```

The app automatically uses this configuration throughout all components and pages.

---

## 🖼️ Image Sources

All product and category images are sourced from:
- **Unsplash**: `https://images.unsplash.com`
- **Picsum**: Can be used as fallback

Images are optimized with query parameters:
- `w=400&h=300&fit=crop` - For category images
- `w=400&h=400&fit=crop` - For product images

### How to Update Images

Images are stored in the `images` array for each product:

```javascript
"images": [
  "https://images.unsplash.com/photo-{id}?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-{id}?w=400&h=400&fit=crop"
]
```

Product detail page uses: `product.images[0]`

---

## 🔄 Data Usage in Components

### ProductCard Component
```javascript
import { CURRENCY } from '../constants/config';

// Display price with currency symbol
<span>{CURRENCY.symbol}{product.price}</span>

// Calculate discount
const discount = ((product.mrp - product.price) / product.mrp) * 100;
```

### Product Detail Page
```javascript
import products from '../data/products.json';
import categories from '../data/categories.json';
import { CURRENCY } from '../constants/config';

// Find product by ID
const product = products.find(p => p.id === id);

// Find category by slug
const category = categories.find(c => c.slug === slug);

// Use product data
{CURRENCY.symbol}{product.price}
```

### Filtering & Sorting
```javascript
// Filter by category
filteredProducts = products.filter(p => p.category === selectedCategory);

// Filter by price range
filteredProducts = products.filter(p => 
  p.price >= minPrice && p.price <= maxPrice
);

// Sort by rating
products.sort((a, b) => b.rating - a.rating);
```

---

## 📊 Sample Product Examples

### Fruits & Vegetables
- Fresh Tomatoes (₹45, MRP ₹60)
- Organic Spinach (₹35, MRP ₹50)
- Bananas (₹55, MRP ₹70)

### Dairy & Eggs
- Full Cream Milk (₹65, MRP ₹80)
- Greek Yogurt (₹120, MRP ₹150)
- Farm Fresh Eggs (₹55, MRP ₹70)

### Kitchen & Home Essentials
- Non-Stick Pan (₹450, MRP ₹600)
- Pressure Cooker (₹1200, MRP ₹1800)
- Microwave (₹5000, MRP ₹8000)

---

## 🔄 Backend Integration

### To Connect to Real Backend:

1. **Replace JSON imports with API calls:**

```javascript
// Before (Mock Data)
import products from '../data/products.json';

// After (API Call)
const [products, setProducts] = useState([]);

useEffect(() => {
  fetch('/api/products')
    .then(res => res.json())
    .then(data => setProducts(data));
}, []);
```

2. **Ensure API response matches structure:**

```javascript
// API should return products with this structure
{
  "id": "1",
  "name": "...",
  "slug": "...",
  "category": "...",
  "brand": "...",
  "price": 45,
  "mrp": 60,
  "unit": "per kg",
  "images": ["..."],
  "description": "...",
  "rating": 4.5,
  "reviewCount": 342,
  "inStock": true,
  "tags": ["..."]
}
```

---

## 📝 Notes

- All prices are in Indian Rupees (₹) by default
- MRP represents the Maximum Retail Price
- Discount is calculated from (MRP - Price)
- Rating scale is 0-5 stars
- All products have at least one image
- Tags help with filtering and categorization
- Product slugs are URL-friendly (no spaces, lowercase)
- Brand names help identify manufacturers
- Review counts indicate product popularity

