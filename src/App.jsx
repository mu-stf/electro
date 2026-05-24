import React, { useState, useEffect } from 'react';
import './App.css';

const productsData = [
  {
    id: 1,
    name: "Minimain VR Headset",
    price: 999.00,
    originalPrice: 1199.00,
    category: "VR",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=500&auto=format&fit=crop",
    discount: "16% OFF",
    description: "Immerse yourself in virtual worlds with unparalleled visual clarity and zero latency. Featuring dual 4K micro-OLED displays, advanced 6DoF spatial tracking, and integrated spatial audio.",
    specs: {
      "Display": "Dual micro-OLED 4K",
      "Refresh Rate": "120Hz",
      "Field of View": "110°",
      "Tracking": "6DoF Inside-Out",
      "Weight": "450g"
    }
  },
  {
    id: 2,
    name: "High-end Laptop Pro",
    price: 1299.00,
    originalPrice: 1499.00,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=500&auto=format&fit=crop",
    discount: "13% OFF",
    description: "Supercharged for creators and developers. Equipped with the latest 12-core processor, 32GB high-speed RAM, and a stunning 120Hz Liquid Retina XDR screen.",
    specs: {
      "Processor": "Intel Core i9 12-Core",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4 SSD",
      "GPU": "NVIDIA RTX 4070 (8GB)",
      "Battery Life": "Up to 18 hours"
    }
  },
  {
    id: 3,
    name: "Smart Speaker G2",
    price: 799.00,
    originalPrice: null,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?q=80&w=500&auto=format&fit=crop",
    discount: null,
    description: "Fill any room with rich, 360-degree high-fidelity audio. Powered by advanced spatial algorithms, the G2 adapts its sound signature to the room's acoustics.",
    specs: {
      "Output Power": "120W Peak",
      "Connectivity": "Wi-Fi 6, Bluetooth 5.2",
      "Voice Control": "Built-in Alexa & Assistant",
      "Frequency Response": "38Hz - 22kHz",
      "Dimensions": "15cm x 15cm x 22cm"
    }
  },
  {
    id: 4,
    name: "Ultra Slim Laptop",
    price: 799.00,
    originalPrice: 999.00,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336715181-48184efad101?q=80&w=500&auto=format&fit=crop",
    discount: "20% OFF",
    description: "Elegantly slim and remarkably light. Built with CNC aluminum and sporting a vibrant QHD IPS display, this is the ultimate companion for productivity on the go.",
    specs: {
      "Processor": "AMD Ryzen 7 5800U",
      "RAM": "16GB LPDDR4X",
      "Storage": "512GB PCIe SSD",
      "Thickness": "12.9 mm",
      "Weight": "1.1 kg"
    }
  },
  {
    id: 5,
    name: "Workstation Laptop",
    price: 999.00,
    originalPrice: 1249.00,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1525547718501-03999182357c?q=80&w=500&auto=format&fit=crop",
    discount: "20% OFF",
    description: "Heavy-duty performance built to tackle massive rendering, compiling, and engineering workloads. Excellent thermal efficiency and rich expansion ports.",
    specs: {
      "Processor": "Intel Core i7 14-Core",
      "RAM": "32GB LPDDR5",
      "Storage": "2TB NVMe Dual Slot",
      "GPU": "NVIDIA RTX 4060 Ti",
      "Display": "16.1\" 165Hz IPS"
    }
  },
  {
    id: 6,
    name: "Pro Studio Speaker",
    price: 599.00,
    originalPrice: 749.00,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=500&auto=format&fit=crop",
    discount: "20% OFF",
    description: "Studio monitors engineered for pristine audio accuracy. Perfect for music producers, audio engineers, and audiophiles seeking uncolored acoustic reproduction.",
    specs: {
      "Drivers": "5\" Kevlar Woofer, 1\" Tweeter",
      "Amplifier": "Class-D Bi-amplified 100W",
      "Inputs": "XLR, TRS, RCA",
      "Controls": "Acoustic Space Tuning",
      "Max SPL": "104 dB"
    }
  },
  {
    id: 7,
    name: "Home Audio Hub",
    price: 499.00,
    originalPrice: 624.00,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1558089628-6613ff485111?q=80&w=500&auto=format&fit=crop",
    discount: "20% OFF",
    description: "A centralized soundbar and subwoofer system that elevates home entertainment to theater levels. Supports Dolby Atmos and wireless multi-room audio sync.",
    specs: {
      "Channels": "5.1.2 Virtual Atmos",
      "Subwoofer": "8\" Wireless Sub",
      "HDMI": "eARC Supported",
      "Total Power": "400W RMS",
      "Wireless": "AirPlay 2, Spotify Connect"
    }
  },
  {
    id: 8,
    name: "Gaming Laptop X",
    price: 1599.00,
    originalPrice: 1999.00,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=500&auto=format&fit=crop",
    discount: "20% OFF",
    description: "Dominate the battlefield with extreme refresh rates and raw computing muscle. Comes with a mechanical RGB keyboard, liquid metal cooling, and premium graphics.",
    specs: {
      "Processor": "AMD Ryzen 9 Octa-Core",
      "RAM": "32GB DDR5 5600MHz",
      "Storage": "2TB NVMe PCIe 4.0 SSD",
      "GPU": "NVIDIA RTX 4080 (12GB)",
      "Display": "17.3\" QHD 240Hz"
    }
  },
  {
    id: 9,
    name: "Portable Mini Speaker",
    price: 199.00,
    originalPrice: 249.00,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?q=80&w=500&auto=format&fit=crop",
    discount: "20% OFF",
    description: "Pocket-sized audio with robust bass and outdoor durability. Fully IP67 dustproof and waterproof, offering 15 hours of playback on a single charge.",
    specs: {
      "Waterproofing": "IP67 Rated",
      "Battery": "Up to 15 hours playback",
      "Charge Port": "USB-C Fast Charge",
      "Dimensions": "9cm x 9cm x 4.5cm",
      "Bluetooth": "LE Version 5.3"
    }
  }
];

const categories = ["All", "Laptops", "Audio", "VR"];

function ProductCard({ product, onAdd, onViewDetails }) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="product-card" onClick={() => onViewDetails(product)}>
      {hasDiscount && (
        <div className="discount-badge">
          {product.discount || `${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF`}
        </div>
      )}
      <div className="image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </div>
      <div className="product-category">{product.category}</div>
      <h3 className="product-name">{product.name}</h3>
      <div className="product-footer">
        <div className="price-container">
          {hasDiscount && <span className="original-price">${product.originalPrice.toFixed(2)}</span>}
          <span className="product-price">${product.price.toFixed(2)}</span>
        </div>
        <button 
          className="add-to-cart-btn" 
          onClick={(e) => {
            e.stopPropagation();
            onAdd(product);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const [toasts, setToasts] = useState([]);
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const triggerToast = (message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        return [...prevCart, { product, quantity: 1 }];
      }
    });
    triggerToast(`Added ${product.name} to cart!`);
  };

  const handleRemoveFromCart = (productId) => {
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      setCart(prev => prev.filter(i => i.product.id !== productId));
      triggerToast(`Removed ${item.product.name} from cart`);
    }
  };

  const handleUpdateQuantity = (productId, amount) => {
    setCart(prevCart => 
      prevCart.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + amount;
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      })
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const randomOrder = 'EL-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(randomOrder);
    setCart([]);
    setIsCartOpen(false);
    setIsCheckoutSuccess(true);
  };

  // Close modals on escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setIsCartOpen(false);
        setIsCheckoutSuccess(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter and sort computation
  const filteredProducts = productsData
    .filter(product => {
      const matchCategory = activeCategory === "All" || product.category === activeCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low-high") return a.price - b.price;
      if (sortBy === "price-high-low") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0; // Default
    });

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <nav>
        <div className="logo">
          ELECTRA <span>⚡</span>
        </div>
        <div className="nav-center">
          <div className="search-wrapper">
            <svg 
              className="search-icon" 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              placeholder="Search products, categories, features..." 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search items"
            />
          </div>
        </div>
        <div className="nav-links">
          <a href="#store-products">Shop</a>
          <a href="#about">Specs</a>
          <a href="#footer">Support</a>
        </div>
        <button className="cart-icon" onClick={() => setIsCartOpen(true)} aria-label="Open cart">
          <svg 
            width="18" 
            height="18" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          Cart
          {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
        </button>
      </nav>

      {/* Hero section */}
      <section className="hero">
        <div className="hero-badge">New Generation 2026</div>
        <h1>Future in your hands.</h1>
        <p>Discover the next level of elite electronics meticulously designed for ultimate productivity, sound clarity, and immersive experiences.</p>
      </section>

      {/* Main product controls */}
      <div id="store-products" className="controls-section">
        <div className="category-filters">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="sort-wrapper">
          <label htmlFor="sort-select" className="sort-label">Sort by:</label>
          <select 
            id="sort-select" 
            className="sort-select" 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Featured</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Products list */}
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAdd={handleAddToCart}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <p style={{ fontSize: '18px' }}>No products found matching "{searchQuery}"</p>
          <button 
            className="category-btn" 
            style={{ marginTop: '16px', display: 'inline-block' }}
            onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Sliding Cart Drawer */}
      <div className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}>
        <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="cart-header">
            <h2>Your Cart ({cartItemCount})</h2>
            <button className="close-btn" onClick={() => setIsCartOpen(false)} aria-label="Close cart">&times;</button>
          </div>
          
          <div className="cart-items">
            {cart.length > 0 ? (
              cart.map(item => (
                <div key={item.product.id} className="cart-item">
                  <div className="cart-item-image">
                    <img src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className="cart-item-info">
                    <div>
                      <h3 className="cart-item-name">{item.product.name}</h3>
                      <div className="cart-item-price">${(item.product.price * item.quantity).toFixed(2)}</div>
                    </div>
                    <div className="cart-item-actions">
                      <div className="quantity-controls">
                        <button className="qty-btn" onClick={() => handleUpdateQuantity(item.product.id, -1)} aria-label="Decrease quantity">-</button>
                        <span className="qty-val">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => handleUpdateQuantity(item.product.id, 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <button className="remove-item-btn" onClick={() => handleRemoveFromCart(item.product.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="cart-empty-state">
                <span className="cart-empty-icon">🛒</span>
                <p>Your cart is feeling a bit light.</p>
                <button className="checkout-btn" style={{ width: 'auto', padding: '10px 24px' }} onClick={() => setIsCartOpen(false)}>Start Shopping</button>
              </div>
            )}
          </div>
          
          {cart.length > 0 && (
            <div className="cart-footer">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <span className="subtotal-amount">${cartTotal.toFixed(2)}</span>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
            </div>
          )}
        </div>
      </div>

      {/* Product Detail Modal */}
      <div className={`modal-overlay ${selectedProduct ? 'open' : ''}`} onClick={() => setSelectedProduct(null)}>
        {selectedProduct && (
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn modal-close-btn" onClick={() => setSelectedProduct(null)} aria-label="Close modal">&times;</button>
            <div className="modal-content">
              <div className="modal-image-side">
                {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                  <div className="discount-badge" style={{ top: '20px', right: '20px' }}>
                    {selectedProduct.discount || "PROMO"}
                  </div>
                )}
                <img src={selectedProduct.image} alt={selectedProduct.name} className="modal-product-image" />
              </div>
              <div className="modal-info-side">
                <span className="modal-category">{selectedProduct.category}</span>
                <h2 className="modal-name">{selectedProduct.name}</h2>
                <div className="modal-price">
                  <span>${selectedProduct.price.toFixed(2)}</span>
                  {selectedProduct.originalPrice && (
                    <span className="original-price" style={{ fontSize: '18px' }}>
                      ${selectedProduct.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                
                <p className="modal-description">{selectedProduct.description}</p>
                
                <div className="specs-title">Technical Specifications</div>
                <table className="specs-table">
                  <tbody>
                    {Object.entries(selectedProduct.specs).map(([key, val]) => (
                      <tr key={key}>
                        <td className="specs-label">{key}</td>
                        <td className="specs-value">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="modal-actions">
                  <button 
                    className="modal-buy-btn" 
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                  >
                    <svg 
                      width="18" 
                      height="18" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Success Modal */}
      <div className={`modal-overlay ${isCheckoutSuccess ? 'open' : ''}`} onClick={() => setIsCheckoutSuccess(false)}>
        <div className="modal-container" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
          <div className="checkout-success-modal">
            <div className="success-icon-wrapper">✓</div>
            <h2>Order Placed!</h2>
            <p>Thank you for shopping at ELECTRA. Your order has been processed and is ready for shipment.</p>
            <div>
              <span className="order-id">Order ID: {orderNumber}</span>
            </div>
            <button className="continue-shopping-btn" onClick={() => setIsCheckoutSuccess(false)}>Continue Shopping</button>
          </div>
        </div>
      </div>

      {/* Toast Notifications */}
      <div className="toasts-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast">
            <span className="toast-icon">✓</span>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer id="footer">
        <p>&copy; 2026 ELECTRA Premium Electronics. Designed with extreme precision. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
