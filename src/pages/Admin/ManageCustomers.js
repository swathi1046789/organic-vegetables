import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import './AdminDashboard.css';

const ManageCustomers = () => {
  const [customers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1-555-1001',
      address: '123 Main St, City',
      totalOrders: 15,
      totalSpent: 345.67,
      subscription: true,
      joinDate: '2023-11-15'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1-555-1002',
      address: '456 Oak Ave, Town',
      totalOrders: 23,
      totalSpent: 567.89,
      subscription: true,
      joinDate: '2023-10-20'
    },
    {
      id: 3,
      name: 'Bob Wilson',
      email: 'bob@example.com',
      phone: '+1-555-1003',
      address: '789 Pine Rd, Village',
      totalOrders: 8,
      totalSpent: 189.45,
      subscription: false,
      joinDate: '2023-12-05'
    },
    {
      id: 4,
      name: 'Alice Brown',
      email: 'alice@example.com',
      phone: '+1-555-1004',
      address: '321 Elm St, City',
      totalOrders: 31,
      totalSpent: 789.23,
      subscription: true,
      joinDate: '2023-09-10'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubscription, setFilterSubscription] = useState('all');

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterSubscription === 'all' ||
      (filterSubscription === 'subscribed' && customer.subscription) ||
      (filterSubscription === 'non-subscribed' && !customer.subscription);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="dashboard">
      <Navbar userType="admin" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Manage Customers</h1>
          <p>View and manage customer information</p>
        </div>

        {/* Customer Stats */}
        <div className="stats-grid" style={{ marginBottom: '30px' }}>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>Total Customers</h3>
              <p>{customers.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <h3>Subscribed</h3>
              <p>{customers.filter(c => c.subscription).length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>Total Orders</h3>
              <p>{customers.reduce((sum, c) => sum + c.totalOrders, 0)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Total Revenue</h3>
              <p>${customers.reduce((sum, c) => sum + c.totalSpent, 0).toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '200px', marginBottom: 0 }}>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ marginBottom: 0 }}
              />
            </div>
            <div className="form-group" style={{ minWidth: '200px', marginBottom: 0 }}>
              <select
                value={filterSubscription}
                onChange={(e) => setFilterSubscription(e.target.value)}
                style={{ marginBottom: 0 }}
              >
                <option value="all">All Customers</option>
                <option value="subscribed">Subscribed Only</option>
                <option value="non-subscribed">Non-Subscribed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Customer Table */}
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Subscription</th>
                <th>Join Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(customer => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.address}</td>
                  <td>{customer.totalOrders}</td>
                  <td>${customer.totalSpent.toFixed(2)}</td>
                  <td>
                    {customer.subscription ? (
                      <span style={{
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: '#4caf50'
                      }}>
                        ✓ Subscribed
                      </span>
                    ) : (
                      <span style={{
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: '#666',
                        backgroundColor: '#e0e0e0'
                      }}>
                        No Subscription
                      </span>
                    )}
                  </td>
                  <td>{customer.joinDate}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              No customers found matching your criteria.
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ManageCustomers;
