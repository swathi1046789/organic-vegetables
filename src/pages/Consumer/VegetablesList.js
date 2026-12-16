import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import './VegetablesList.css';

const VegetablesList = () => {
  const [vegetables] = useState([
    {
      id: 1,
      name: 'Organic Tomatoes',
      price: 3.99,
      unit: 'kg',
      stock: 50,
      available: true,
      image: '🍅',
      description: 'Fresh, juicy organic tomatoes perfect for salads and cooking'
    },
    {
      id: 2,
      name: 'Fresh Spinach',
      price: 2.49,
      unit: 'bunch',
      stock: 30,
      available: true,
      image: '🥬',
      description: 'Nutrient-rich organic spinach, great for smoothies and cooking'
    },
    {
      id: 3,
      name: 'Organic Carrots',
      price: 1.99,
      unit: 'kg',
      stock: 45,
      available: true,
      image: '🥕',
      description: 'Sweet and crunchy carrots, perfect for snacking and cooking'
    },
    {
      id: 4,
      name: 'Fresh Broccoli',
      price: 3.49,
      unit: 'piece',
      stock: 25,
      available: true,
      image: '🥦',
      description: 'Healthy broccoli florets, packed with vitamins and minerals'
    },
    {
      id: 5,
      name: 'Bell Peppers',
      price: 4.99,
      unit: 'kg',
      stock: 20,
      available: true,
      image: '🫑',
      description: 'Colorful and crisp bell peppers, great for stir-fries'
    },
    {
      id: 6,
      name: 'Cucumbers',
      price: 2.29,
      unit: 'kg',
      stock: 35,
      available: true,
      image: '🥒',
      description: 'Fresh and crispy cucumbers, perfect for salads'
    },
    {
      id: 7,
      name: 'Lettuce',
      price: 1.99,
      unit: 'head',
      stock: 40,
      available: true,
      image: '🥗',
      description: 'Crisp lettuce leaves, ideal for fresh salads'
    },
    {
      id: 8,
      name: 'Potatoes',
      price: 1.49,
      unit: 'kg',
      stock: 60,
      available: true,
      image: '🥔',
      description: 'Versatile organic potatoes for all your cooking needs'
    }
  ]);

  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showAlert, setShowAlert] = useState(false);

  const filteredVegetables = vegetables
    .filter(veg =>
      veg.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });

  const handleQuantityChange = (vegId, value) => {
    setQuantities({
      ...quantities,
      [vegId]: Math.max(1, parseInt(value) || 1)
    });
  };

  const addToCart = (vegetable) => {
    const quantity = quantities[vegetable.id] || 1;
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const existingItem = existingCart.find(item => item.id === vegetable.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      existingCart.push({
        ...vegetable,
        quantity: quantity
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    setCart(existingCart);
    
    // Show success alert
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
    
    // Reset quantity
    setQuantities({ ...quantities, [vegetable.id]: 1 });
  };

  return (
    <div className="vegetables-page">
      <Navbar userType="consumer" />

      {showAlert && (
        <div className="success-alert">
          ✓ Item added to cart successfully!
        </div>
      )}

      <div className="vegetables-container">
        <div className="dashboard-header">
          <h1>🥬 Fresh Organic Vegetables</h1>
          <p>Browse our selection of farm-fresh organic vegetables</p>
        </div>

        {/* Search and Filter */}
        <div className="search-filter-bar">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search vegetables..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-box">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Vegetables Grid */}
        {filteredVegetables.length > 0 ? (
          <div className="vegetables-grid">
            {filteredVegetables.map(veg => (
              <div key={veg.id} className="vegetable-card">
                <div className="veg-image">{veg.image}</div>
                
                <div className="veg-info">
                  <h3 className="veg-name">{veg.name}</h3>
                  <p className="veg-description">{veg.description}</p>
                  
                  <div className="veg-price-row">
                    <div>
                      <span className="veg-price">${veg.price}</span>
                      <span className="veg-unit">/{veg.unit}</span>
                    </div>
                  </div>
                  
                  <p className="veg-stock">
                    {veg.stock > 20 ? (
                      <span className="stock-available">✓ In Stock ({veg.stock})</span>
                    ) : veg.stock > 0 ? (
                      <span className="stock-low">⚠ Low Stock ({veg.stock})</span>
                    ) : (
                      <span className="stock-out">✗ Out of Stock</span>
                    )}
                  </p>
                  
                  {veg.available && veg.stock > 0 ? (
                    <>
                      <div className="quantity-selector">
                        <label>Qty:</label>
                        <input
                          type="number"
                          min="1"
                          max={veg.stock}
                          value={quantities[veg.id] || 1}
                          onChange={(e) => handleQuantityChange(veg.id, e.target.value)}
                        />
                        <span style={{ fontSize: '12px', color: '#666' }}>{veg.unit}</span>
                      </div>
                      
                      <button
                        className="btn-add-cart"
                        onClick={() => addToCart(veg)}
                      >
                        🛒 Add to Cart
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="unavailable-badge">Unavailable</span>
                      <button className="btn-add-cart" disabled>
                        Out of Stock
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No vegetables found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default VegetablesList;
