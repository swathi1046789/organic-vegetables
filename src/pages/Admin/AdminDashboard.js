import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 145,
    totalVegetables: 32,
    totalCustomers: 89,
    totalDrivers: 12,
    pendingOrders: 23,
    revenue: 12450
  });

  const recentActivities = [
    { icon: '🛒', text: 'New order placed by John Doe', time: '5 minutes ago' },
    { icon: '🥬', text: 'Added new vegetable: Organic Spinach', time: '1 hour ago' },
    { icon: '🚚', text: 'Order #1234 delivered successfully', time: '2 hours ago' },
    { icon: '👤', text: 'New customer registered: Jane Smith', time: '3 hours ago' },
    { icon: '📦', text: 'Order #1233 assigned to driver', time: '4 hours ago' }
  ];

  return (
    <div className="dashboard">
      <Navbar userType="admin" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome back! Here's what's happening with your store today.</p>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>Total Orders</h3>
              <p>{stats.totalOrders}</p>
              <span>↑ 12% from last month</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🥬</div>
            <div className="stat-info">
              <h3>Total Vegetables</h3>
              <p>{stats.totalVegetables}</p>
              <span>↑ 5 new items</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>Total Customers</h3>
              <p>{stats.totalCustomers}</p>
              <span>↑ 8% growth</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-info">
              <h3>Active Drivers</h3>
              <p>{stats.totalDrivers}</p>
              <span>All available</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>Pending Orders</h3>
              <p>{stats.pendingOrders}</p>
              <span>Need assignment</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Revenue (Monthly)</h3>
              <p>${stats.revenue}</p>
              <span>↑ 15% increase</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/admin/vegetables" className="action-card">
              <div className="action-icon">🥬</div>
              <h3>Manage Vegetables</h3>
            </Link>

            <Link to="/admin/orders" className="action-card">
              <div className="action-icon">📦</div>
              <h3>Manage Orders</h3>
            </Link>

            <Link to="/admin/drivers" className="action-card">
              <div className="action-icon">🚚</div>
              <h3>Manage Drivers</h3>
            </Link>

            <Link to="/admin/customers" className="action-card">
              <div className="action-icon">👥</div>
              <h3>View Customers</h3>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <h2>Recent Activity</h2>
          <ul className="activity-list">
            {recentActivities.map((activity, index) => (
              <li key={index} className="activity-item">
                <span className="activity-icon">{activity.icon}</span>
                <div className="activity-info">
                  <p>{activity.text}</p>
                  <span>{activity.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
