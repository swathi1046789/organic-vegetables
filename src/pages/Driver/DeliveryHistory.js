import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import '../Admin/AdminDashboard.css';

const DeliveryHistory = () => {
  const [history] = useState([
    {
      id: 1001,
      customerName: 'Alice Brown',
      address: '321 Elm St, City',
      items: 4,
      total: 15.67,
      date: '2024-01-14',
      time: '03:45 PM',
      earnings: 5.00
    },
    {
      id: 998,
      customerName: 'Mike Johnson',
      address: '555 Maple Dr, Town',
      items: 3,
      total: 11.25,
      date: '2024-01-14',
      time: '02:30 PM',
      earnings: 4.50
    },
    {
      id: 995,
      customerName: 'Sarah Williams',
      address: '777 Cedar Ln, Village',
      items: 5,
      total: 18.90,
      date: '2024-01-14',
      time: '01:15 PM',
      earnings: 5.50
    },
    {
      id: 992,
      customerName: 'Tom Davis',
      address: '999 Birch Rd, City',
      items: 2,
      total: 8.45,
      date: '2024-01-13',
      time: '05:20 PM',
      earnings: 4.00
    },
    {
      id: 989,
      customerName: 'Emma Wilson',
      address: '111 Oak St, Town',
      items: 6,
      total: 22.30,
      date: '2024-01-13',
      time: '04:00 PM',
      earnings: 6.00
    }
  ]);

  const [filterDate, setFilterDate] = useState('all');

  const filteredHistory = filterDate === 'all'
    ? history
    : history.filter(h => h.date === filterDate);

  const totalEarnings = filteredHistory.reduce((sum, h) => sum + h.earnings, 0);
  const totalDeliveries = filteredHistory.length;

  const uniqueDates = [...new Set(history.map(h => h.date))];

  return (
    <div className="dashboard">
      <Navbar userType="driver" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>📜 Delivery History</h1>
          <p>View your completed deliveries</p>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ marginBottom: '30px' }}>
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>Total Deliveries</h3>
              <p>{totalDeliveries}</p>
              <span>{filterDate === 'all' ? 'All time' : filterDate}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Total Earnings</h3>
              <p>${totalEarnings.toFixed(2)}</p>
              <span>{filterDate === 'all' ? 'All time' : filterDate}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>Average per Delivery</h3>
              <p>${totalDeliveries > 0 ? (totalEarnings / totalDeliveries).toFixed(2) : '0.00'}</p>
              <span>Earnings</span>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="card" style={{ marginBottom: '20px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Filter by Date</label>
            <select
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              style={{ maxWidth: '300px' }}
            >
              <option value="all">All Dates</option>
              {uniqueDates.map(date => (
                <option key={date} value={date}>{date}</option>
              ))}
            </select>
          </div>
        </div>

        {/* History Table */}
        {filteredHistory.length > 0 ? (
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Address</th>
                  <th>Items</th>
                  <th>Order Total</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Earnings</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{order.address}</td>
                    <td>{order.items} items</td>
                    <td>${order.total.toFixed(2)}</td>
                    <td>{order.date}</td>
                    <td>{order.time}</td>
                    <td>
                      <span style={{
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: '#4caf50'
                      }}>
                        ${order.earnings.toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '80px', marginBottom: '20px' }}>📜</div>
            <h2 style={{ color: 'var(--text-dark)', marginBottom: '10px' }}>
              No delivery history
            </h2>
            <p style={{ color: 'var(--text-light)' }}>
              No deliveries found for the selected filter
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default DeliveryHistory;
