import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import '../Admin/AdminDashboard.css';

const DriverDashboard = () => {
  const driverName = localStorage.getItem('userName') || 'Driver';

  const stats = {
    assignedOrders: 3,
    completedToday: 5,
    totalEarnings: 125.50,
    totalDeliveries: 148
  };

  const todayOrders = [
    {
      id: 1002,
      customerName: 'Jane Smith',
      address: '456 Oak Ave, Town',
      items: 2,
      status: 'assigned',
      time: '10:00 AM'
    },
    {
      id: 1005,
      customerName: 'John Doe',
      address: '123 Main St, City',
      items: 3,
      status: 'in_delivery',
      time: '11:30 AM'
    },
    {
      id: 1007,
      customerName: 'Bob Wilson',
      address: '789 Pine Rd, Village',
      items: 4,
      status: 'assigned',
      time: '02:00 PM'
    }
  ];

  return (
    <div className="dashboard">
      <Navbar userType="driver" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Welcome, {driverName}! 🚚</h1>
          <p>Your delivery dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <h3>Assigned Orders</h3>
              <p>{stats.assignedOrders}</p>
              <span>Pending delivery</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Completed Today</h3>
              <p>{stats.completedToday}</p>
              <span>Great job!</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Today's Earnings</h3>
              <p>${stats.totalEarnings.toFixed(2)}</p>
              <span>Keep going!</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-info">
              <h3>Total Deliveries</h3>
              <p>{stats.totalDeliveries}</p>
              <span>All time</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/driver/orders" className="action-card">
              <div className="action-icon">📦</div>
              <h3>Assigned Orders</h3>
            </Link>

            <Link to="/driver/history" className="action-card">
              <div className="action-icon">📜</div>
              <h3>Delivery History</h3>
            </Link>
          </div>
        </div>

        {/* Today's Deliveries */}
        <div className="recent-activity">
          <h2>Today's Delivery Schedule</h2>
          {todayOrders.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Delivery Address</th>
                  <th>Items</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {todayOrders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{order.address}</td>
                    <td>{order.items} items</td>
                    <td>{order.time}</td>
                    <td>
                      <span style={{
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: order.status === 'in_delivery' ? '#9c27b0' : '#2196f3'
                      }}>
                        {order.status === 'in_delivery' ? 'In Delivery' : 'Assigned'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              No deliveries scheduled for today.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DriverDashboard;
