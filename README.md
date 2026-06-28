# Fresh Farm Eggs - Online Ordering Platform

🐔 A modern, fully functional website for ordering fresh farm eggs online with real-time shopping cart, product catalog, and delivery information.

## Project Overview

This is an e-commerce website for a poultry farming business that allows customers to:
- Browse fresh egg products and chicken meat
- Add items to a shopping cart
- View order summary with prices
- Learn about delivery options
- Contact the farm directly
- Subscribe to weekly egg deliveries

## Key Features

### 🛒 Shopping Cart System
- Add/remove products to cart
- Update quantities in real-time
- Cart persists during session
- Cart badge shows total items
- Slide-out cart sidebar with full order summary

### 📦 Product Catalog
- 6+ products with descriptions
- Different package sizes (dozen, bulk, subscription)
- Popular items highlighted with badges
- Clear pricing and quantity information
- Quick add-to-cart buttons

### 🚚 Delivery Information
- Delivery areas and coverage
- Fast delivery guarantee (within 24 hours)
- Free delivery on orders over $30
- Order tracking information
- Safe packaging details

### ℹ️ Customer Information
- Why choose our eggs (6 key benefits)
- How it works (4-step process)
- Customer testimonials
- Contact information and contact form
- Business hours and location

## Website Sections

1. **Navigation Bar** - Shop, About Us, Delivery, Contact links + Cart button
2. **Hero Section** - Eye-catching headline and CTA
3. **Why Choose Us** - 6 feature cards (Organic, Free-Range, Fresh, Delivery, Prices, Quality)
4. **Products** - Product grid with 6 items (Brown Eggs, White Eggs, Bundles, Bulk, Subscription, Meat)
5. **How It Works** - 4-step ordering process
6. **Delivery Info** - Coverage area, times, tracking, packaging
7. **Testimonials** - Customer reviews
8. **Contact** - Contact form and business details
9. **Cart Sidebar** - Full shopping cart management

## Product Catalog

| Product | Price | Quantity | Details |
|---------|-------|----------|---------|
| Fresh Brown Eggs | $5.00 | Dozen (12) | Organic, free-range |
| Premium White Eggs | $4.50 | Dozen (12) | High-quality |
| Assorted Bundle | $9.00 | 2 Dozens (24) | Mix of brown & white |
| Bulk Order | $35.00 | 100 Eggs | For restaurants |
| Weekly Subscription | $20.00 | Per Month | 4 deliveries |
| Fresh Chicken Meat | $12.00 | Per kg | Farm-raised |

## Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gasanabruce208-eng/poultry-farming.git
cd poultry-farming
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open in browser:
```
http://localhost:3000
```

## How the Shopping Cart Works

1. **Browse Products** - View all available eggs and products
2. **Add to Cart** - Click "Add to Cart" button on any product
3. **View Cart** - Click cart icon (top-right) to see items
4. **Manage Cart** - 
   - Increase/decrease quantities
   - Remove items
   - See live total price
5. **Checkout** - Click "Proceed to Checkout" to complete order
   - (Note: In production, this would connect to a payment gateway)

## Features Breakdown

### Frontend
- ✅ React hooks (useState) for state management
- ✅ Interactive shopping cart
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dynamic price calculations
- ✅ Product filters and display
- ✅ Smooth animations and transitions

### Product Management
- ✅ 6 sample products with full details
- ✅ Popular item badges
- ✅ Product descriptions and pricing
- ✅ Quantity options
- ✅ Easy to add more products

### User Experience
- ✅ Quick add-to-cart
- ✅ Visual feedback on interactions
- ✅ Cart count badge
- ✅ Mobile-friendly navigation
- ✅ Sticky navbar for easy access

## Customization Guide

### Add New Products
Edit `app/page.js`, find the `products` array:

```javascript
const products = [
  {
    id: 7,
    name: 'Your Product Name',
    description: 'Product description here',
    price: 15,
    quantity: 'Unit (details)',
    image: '🥚',
    popular: false,
  },
  // Add more...
]
```

### Change Colors
Edit `app/globals.css`, modify the `:root` variables:

```css
:root {
  --primary-color: #f59e0b;      /* Gold/Amber */
  --secondary-color: #1f2937;    /* Dark Gray */
  --text-color: #333;
  --light-bg: #f9fafb;
  --border-color: #e5e7eb;
}
```

### Update Business Information
- Contact section in `app/page.js`
- Phone, email, address, hours
- Logo text in navbar

### Add Payment Gateway
1. Choose a provider (Stripe, PayPal, Square)
2. Add API keys
3. Update checkout button click handler
4. Integrate payment form

## How to Integrate Payments (Next Steps)

To make the checkout functional, you can integrate with:

### Option 1: Stripe
```javascript
import Stripe from '@stripe/stripe-js';

const handleCheckout = async () => {
  // Connect cart items to Stripe
  // Create payment intent
  // Handle response
}
```

### Option 2: PayPal
```javascript
// Integrate PayPal SDK
// Create order on backend
// Capture payment
```

### Option 3: Custom Backend
```javascript
// Create API endpoint for processing orders
// Store orders in database
// Send confirmation emails
```

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Options
- Netlify
- AWS Amplify
- DigitalOcean
- Railway
- Render

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library with hooks
- **CSS3** - Modern responsive design
- **JavaScript** - Dynamic functionality
- **Responsive Design** - Mobile-first approach

## Project Structure

```
poultry-farming/
├── app/
│   ├── page.js           # Main product page with cart
│   ├── layout.js         # Layout wrapper
│   └── globals.css       # Global styles
├── package.json
├── next.config.js
└── README.md
```

## Features Not Yet Implemented

These can be added in future updates:

- [ ] User authentication (login/signup)
- [ ] Payment processing
- [ ] Order history
- [ ] Delivery tracking
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Email notifications
- [ ] Reviews and ratings
- [ ] Coupon/promo codes
- [ ] Subscription management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- ⚡ Fast load times
- 📱 Mobile-optimized
- 🎨 Smooth animations
- 🚀 Responsive interactions

## Support & Contact

**Farm Contact:**
- 📞 Phone: +1 (555) 123-4567
- 📧 Email: order@freshfarmeggs.com
- 📍 Location: 123 Farm Lane, Green Valley
- ⏰ Hours: Mon-Sun 7 AM - 8 PM

## License

Open source and available for personal and commercial use.

---

**Version:** 1.0.0  
**Last Updated:** 2026  
**Creator:** GASANA Bruce
