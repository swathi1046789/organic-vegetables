import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import './VegetablesList.css';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const updatedCart = cartItems.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (itemId) => {
    const updatedCart = cartItems.filter(item => item.id !== itemId);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    
    // Create order
    const order = {
      id: Math.floor(Math.random() * 10000),
      items: cartItems,
      total: calculateTotal(),
      address: address,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    // Save to orders (in real app, this would be an API call)
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    existingOrders.push(order);
    localStorage.setItem('orders', JSON.stringify(existingOrders));

    // Clear cart
    localStorage.removeItem('cart');
    setCartItems([]);
    
    // Show success and redirect
    alert('Order placed successfully! 🎉');
    navigate('/consumer/orders');
  };

  return (
    <div className="dashboard">
      <Navbar userType="consumer" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>🛒 Shopping Cart</h1>
          <p>Review your items and proceed to checkout</p>
        </div>

        {cartItems.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
            {/* Cart Items */}
            <div className="card">
              <h2 style={{ marginBottom: '20px', color: 'var(--primary-green)' }}>
                Cart Items ({cartItems.length})
              </h2>
              
              {cartItems.map(item => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '20px',
                    borderBottom: '1px solid var(--border-color)',
                    gap: '20px'
                  }}
                >
                  <div style={{ fontSize: '48px' }}>{item.image}</div>
                  
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: 'var(--primary-green)', marginBottom: '5px' }}>
                      {item.name}
                    </h3>
                    <p style={{ color: 'var(--text-light)', fontSize: '14px' }}>
                      ${item.price} per {item.unit}
                    </p>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      style={{
                        padding: '5px 12px',
                        fontSize: '18px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        backgroundColor: 'white'
                      }}
                    >
                      -
                    </button>
                    <span style={{ minWidth: '40px', textAlign: 'center', fontWeight: 'bold' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      style={{
                        padding: '5px 12px',
                        fontSize: '18px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        backgroundColor: 'white'
                      }}
                    >
                      +
                    </button>
                  </div>
                  
                  <div style={{ minWidth: '100px', textAlign: 'right' }}>
                    <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--primary-green)' }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => removeItem(item.id)}
                    className="btn btn-danger"
                    style={{ padding: '8px 15px' }}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <div className="card">
                <h2 style={{ marginBottom: '20px', color: 'var(--primary-green)' }}>
                  Order Summary
                </h2>
                
                <div style={{ marginBottom: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span>Subtotal:</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span>Delivery Fee:</span>
                    <span>$5.00</span>
                  </div>
                  <hr style={{ margin: '15px 0', border: '1px solid var(--border-color)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
                    <span>Total:</span>
                    <span style={{ color: 'var(--primary-green)' }}>
                      ${(calculateTotal() + 5).toFixed(2)}
                    </span>
                  </div>
                </div>

                {!showCheckout ? (
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '15px', fontSize: '16px' }}
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <form onSubmit={handleCheckout}>
                    <div className="form-group">
                      <label>Delivery Address</label>
                      <textarea
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        rows="3"
                        placeholder="Enter your delivery address"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ width: '100%', padding: '15px', fontSize: '16px' }}
                    >
                      Place Order
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '80px', marginBottom: '20px' }}>🛒</div>
            <h2 style={{ color: 'var(--text-dark)', marginBottom: '10px' }}>
              Your cart is empty
            </h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '30px' }}>
              Add some fresh vegetables to get started!
            </p>
            <button
              onClick={() => navigate('/consumer/vegetables')}
              className="btn btn-primary"
            >
              Browse Vegetables
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
