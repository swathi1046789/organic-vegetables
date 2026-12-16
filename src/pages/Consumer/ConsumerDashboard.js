import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import '../Admin/AdminDashboard.css';

const ConsumerDashboard = () => {
  const userName = localStorage.getItem('userName') || 'Customer';

  const stats = {
    totalOrders: 12,
    activeOrders: 2,
    completedOrders: 10,
    totalSpent: 345.67
  };

  const recentOrders = [
    { id: 1001, items: 'Tomatoes, Spinach', total: 10.47, status: 'Delivered', date: '2024-01-10' },
    { id: 1005, items: 'Carrots, Broccoli', total: 8.95, status: 'In Delivery', date: '2024-01-15' },
    { id: 1008, items: 'Bell Peppers', total: 4.99, status: 'Processing', date: '2024-01-15' }
  ];

  return (
    <div className="dashboard">
      <Navbar userType="consumer" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Welcome, {userName}! 🌿</h1>
          <p>Your healthy lifestyle dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>Total Orders</h3>
              <p>{stats.totalOrders}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-info">
              <h3>Active Orders</h3>
              <p>{stats.activeOrders}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Completed</h3>
              <p>{stats.completedOrders}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Total Spent</h3>
              <p>${stats.totalSpent.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/consumer/vegetables" className="action-card">
              <div className="action-icon">🥬</div>
              <h3>Browse Vegetables</h3>
            </Link>

            <Link to="/consumer/cart" className="action-card">
              <div className="action-icon">🛒</div>
              <h3>My Cart</h3>
            </Link>

            <Link to="/consumer/orders" className="action-card">
              <div className="action-icon">📦</div>
              <h3>Order History</h3>
            </Link>

            <Link to="/consumer/subscription" className="action-card">
              <div className="action-icon">📅</div>
              <h3>Subscriptions</h3>
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="recent-activity">
          <h2>Recent Orders</h2>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.items}</td>
                  <td>${order.total.toFixed(2)}</td>
                  <td>
                    <span style={{
                      padding: '5px 10px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: 'white',
                      backgroundColor: order.status === 'Delivered' ? '#4caf50' : '#2196f3'
                    }}>
                      {order.status}
                    </span>
                  </td>
                  <td>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ConsumerDashboard;
