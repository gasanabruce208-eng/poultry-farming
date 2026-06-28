'use client'

import { useState } from 'react'

export default function Home() {
  const [cartItems, setCartItems] = useState([])
  const [showCart, setShowCart] = useState(false)

  const products = [
    {
      id: 1,
      name: 'Fresh Brown Eggs',
      description: 'Free-range, organic brown eggs. Farm-fresh daily.',
      price: 5,
      quantity: 'Dozen (12 eggs)',
      image: '🥚',
      popular: true,
    },
    {
      id: 2,
      name: 'Premium White Eggs',
      description: 'High-quality white eggs from healthy hens.',
      price: 4.50,
      quantity: 'Dozen (12 eggs)',
      image: '🥚',
      popular: false,
    },
    {
      id: 3,
      name: 'Assorted Eggs Bundle',
      description: 'Mix of brown and white eggs. Best value!',
      price: 9,
      quantity: '2 Dozens (24 eggs)',
      image: '🥚',
      popular: false,
    },
    {
      id: 4,
      name: 'Bulk Order - 100 Eggs',
      description: 'Perfect for restaurants and businesses.',
      price: 35,
      quantity: '100 Fresh Eggs',
      image: '🥚',
      popular: true,
    },
    {
      id: 5,
      name: 'Weekly Subscription',
      description: 'Get fresh eggs delivered every week.',
      price: 20,
      quantity: 'Per Month (4 deliveries)',
      image: '📦',
      popular: false,
    },
    {
      id: 6,
      name: 'Fresh Chicken Meat',
      description: 'Farm-raised chicken. Premium quality.',
      price: 12,
      quantity: 'Per kg',
      image: '🍗',
      popular: false,
    },
  ]

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id)
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ))
    }
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <main>
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="logo">🐔 Fresh Farm Eggs</div>
          <div className="nav-right">
            <ul className="nav-links">
              <li><a href="#products">Shop</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#delivery">Delivery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
            <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
              🛒 Cart ({cartCount})
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Fresh Eggs Delivered to Your Door</h1>
          <p>Farm-fresh, organic eggs from healthy, happy hens</p>
          <p className="hero-tagline">Order online. Delivered fresh within 24 hours.</p>
          <a href="#products" className="btn btn-primary">Start Shopping</a>
        </div>
      </section>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="cart-sidebar">
          <div className="cart-header">
            <h2>Shopping Cart</h2>
            <button className="close-btn" onClick={() => setShowCart(false)}>✕</button>
          </div>
          
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>${item.price.toFixed(2)} x {item.quantity}</p>
                    </div>
                    <div className="cart-item-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <h3>Total: ${cartTotal.toFixed(2)}</h3>
                <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Why Choose Us */}
      <section id="about" className="container">
        <h2>Why Choose Our Eggs?</h2>
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>100% Organic</h3>
            <p>No antibiotics, hormones, or GMOs. Pure and natural.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🐔</div>
            <h3>Free-Range Hens</h3>
            <p>Happy, healthy hens produce better eggs.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Farm-Fresh Daily</h3>
            <p>Collected and packaged fresh every single day.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📦</div>
            <h3>Fast Delivery</h3>
            <p>Delivered to your home within 24 hours of order.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Direct from farm to home. No middlemen.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Quality Guaranteed</h3>
            <p>Every egg inspected for quality and freshness.</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="container">
        <h2>Our Products</h2>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              {product.popular && <span className="popular-badge">⭐ Popular</span>}
              <div className="product-image">{product.image}</div>
              <h3>{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <p className="product-quantity">{product.quantity}</p>
              <div className="product-footer">
                <span className="price">${product.price.toFixed(2)}</span>
                <button className="btn btn-small" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Browse Products</h3>
              <p>Choose from fresh eggs, meat, or subscribe for weekly deliveries.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Add to Cart</h3>
              <p>Select quantity and add your favorite products to the cart.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Checkout</h3>
              <p>Enter delivery address and choose payment method.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Fast Delivery</h3>
              <p>Your fresh eggs arrive within 24 hours, packaged safely.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Information */}
      <section id="delivery" className="container">
        <h2>Delivery Information</h2>
        <div className="delivery-info">
          <div className="info-card">
            <h3>🚗 Delivery Areas</h3>
            <p>We deliver within the city and surrounding areas. Free delivery on orders above $30.</p>
          </div>
          <div className="info-card">
            <h3>⏰ Delivery Times</h3>
            <p>Orders placed before 6 PM are delivered next morning. Orders after 6 PM delivered within 48 hours.</p>
          </div>
          <div className="info-card">
            <h3>📞 Track Your Order</h3>
            <p>Receive SMS updates when your order is packed and on its way.</p>
          </div>
          <div className="info-card">
            <h3>❄️ Safe Packaging</h3>
            <p>All eggs packed in insulated boxes with ice packs to keep them fresh.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial">
              <p>"The freshest eggs I've ever had! Taste is incredible."</p>
              <h4>- Sarah M.</h4>
            </div>
            <div className="testimonial">
              <p>"Super convenient and fast delivery. Highly recommended!"</p>
              <h4>- John D.</h4>
            </div>
            <div className="testimonial">
              <p>"Love supporting local farmers. Great quality and fair prices."</p>
              <h4>- Mary K.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container">
        <h2>Get in Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Details</h3>
            <p><strong>📞 Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>📧 Email:</strong> order@freshfarmeggs.com</p>
            <p><strong>📍 Location:</strong> 123 Farm Lane, Green Valley</p>
            <p><strong>⏰ Hours:</strong> Mon-Sun 7 AM - 8 PM</p>
          </div>
          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2026 Fresh Farm Eggs. All rights reserved.</p>
          <p>Fresh eggs from farm to your home within 24 hours.</p>
        </div>
      </footer>
    </main>
  )
}
