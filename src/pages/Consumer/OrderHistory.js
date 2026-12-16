import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import '../Admin/AdminDashboard.css';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ff9800';
      case 'assigned': return '#2196f3';
      case 'in_delivery': return '#9c27b0';
      case 'delivered': return '#4caf50';
      case 'cancelled': return '#f44336';
      default: return '#666';
    }
  };

  const getStatusText = (status) => {
    return status.replace('_', ' ').toUpperCase();
  };

  return (
    <div className="dashboard">
      <Navbar userType="consumer" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>📦 Order History</h1>
          <p>Track your current and past orders</p>
        </div>

        {orders.length > 0 ? (
          <div className="card">
            {orders.map(order => (
              <div
                key={order.id}
                style={{
                  padding: '25px',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '10px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                  <div>
                    <h3 style={{ color: 'var(--primary-green)', marginBottom: '5px' }}>
                      Order #{order.id}
                    </h3>
                    <p style={{ color: 'var(--text-light)', fontSize: '14px' }}>
                      📅 {order.date}
                    </p>
                  </div>
                  <span style={{
                    padding: '8px 15px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: 'white',
                    backgroundColor: getStatusColor(order.status)
                  }}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <h4 style={{ marginBottom: '10px', color: 'var(--text-dark)' }}>Items:</h4>
                  {order.items && order.items.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        padding: '10px',
                        backgroundColor: 'var(--bg-green)',
                        borderRadius: '8px',
                        marginBottom: '8px'
                      }}
                    >
                      <span style={{ fontSize: '24px' }}>{item.image}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: '500', marginBottom: '3px' }}>{item.name}</p>
                        <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>
                          Qty: {item.quantity} {item.unit} × ${item.price}
                        </p>
                      </div>
                      <p style={{ fontWeight: 'bold', color: 'var(--primary-green)' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '14px', color: 'var(--text-light)', marginBottom: '5px' }}>
                      📍 Delivery Address:
                    </p>
                    <p style={{ fontWeight: '500' }}>{order.address}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '14px', color: 'var(--text-light)', marginBottom: '5px' }}>
                      Total Amount
                    </p>
                    <p style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary-green)' }}>
                      ${order.total.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '80px', marginBottom: '20px' }}>📦</div>
            <h2 style={{ color: 'var(--text-dark)', marginBottom: '10px' }}>
              No orders yet
            </h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '30px' }}>
              Start shopping to see your order history here
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default OrderHistory;
