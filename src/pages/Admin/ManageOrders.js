import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import './AdminDashboard.css';

const ManageOrders = () => {
  const [orders, setOrders] = useState([
    {
      id: 1001,
      customerName: 'John Doe',
      items: 'Tomatoes (2kg), Spinach (1 bunch)',
      total: 10.47,
      status: 'pending',
      date: '2024-01-15',
      address: '123 Main St, City',
      driver: null
    },
    {
      id: 1002,
      customerName: 'Jane Smith',
      items: 'Carrots (3kg), Broccoli (2 pieces)',
      total: 12.95,
      status: 'assigned',
      date: '2024-01-15',
      address: '456 Oak Ave, Town',
      driver: 'Mike Johnson'
    },
    {
      id: 1003,
      customerName: 'Bob Wilson',
      items: 'Bell Peppers (1kg), Tomatoes (1kg)',
      total: 8.98,
      status: 'in_delivery',
      date: '2024-01-14',
      address: '789 Pine Rd, Village',
      driver: 'Sarah Davis'
    },
    {
      id: 1004,
      customerName: 'Alice Brown',
      items: 'Spinach (2 bunches), Carrots (2kg)',
      total: 8.96,
      status: 'delivered',
      date: '2024-01-14',
      address: '321 Elm St, City',
      driver: 'Mike Johnson'
    }
  ]);

  const [drivers] = useState([
    { id: 1, name: 'Mike Johnson', available: true },
    { id: 2, name: 'Sarah Davis', available: false },
    { id: 3, name: 'Tom Anderson', available: true }
  ]);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);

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

  const handleAssignDriver = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    setSelectedOrder(order);
    setShowAssignModal(true);
  };

  const assignDriver = (driverName) => {
    setOrders(orders.map(order =>
      order.id === selectedOrder.id
        ? { ...order, driver: driverName, status: 'assigned' }
        : order
    ));
    setShowAssignModal(false);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="dashboard">
      <Navbar userType="admin" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Manage Orders</h1>
          <p>View and manage all customer orders</p>
        </div>

        {/* Order Statistics */}
        <div className="stats-grid" style={{ marginBottom: '30px' }}>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>Pending Orders</h3>
              <p>{orders.filter(o => o.status === 'pending').length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <h3>Assigned Orders</h3>
              <p>{orders.filter(o => o.status === 'assigned').length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-info">
              <h3>In Delivery</h3>
              <p>{orders.filter(o => o.status === 'in_delivery').length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Delivered</h3>
              <p>{orders.filter(o => o.status === 'delivered').length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Date</th>
                <th>Driver</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.items}</td>
                  <td>${order.total.toFixed(2)}</td>
                  <td>{order.date}</td>
                  <td>{order.driver || 'Not assigned'}</td>
                  <td>
                    <span style={{
                      padding: '5px 10px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: 'white',
                      backgroundColor: getStatusColor(order.status)
                    }}>
                      {getStatusText(order.status)}
                    </span>
                  </td>
                  <td>
                    {order.status === 'pending' && (
                      <button
                        onClick={() => handleAssignDriver(order.id)}
                        className="btn btn-primary"
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                      >
                        Assign Driver
                      </button>
                    )}
                    {order.status === 'assigned' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'in_delivery')}
                        className="btn btn-secondary"
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                      >
                        Mark In Delivery
                      </button>
                    )}
                    {order.status === 'in_delivery' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'delivered')}
                        className="btn btn-primary"
                        style={{ padding: '5px 10px', fontSize: '12px', backgroundColor: '#4caf50' }}
                      >
                        Mark Delivered
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Driver Modal */}
      {showAssignModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h2>Assign Driver to Order #{selectedOrder?.id}</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>
              Customer: {selectedOrder?.customerName}<br />
              Address: {selectedOrder?.address}
            </p>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '15px' }}>Available Drivers:</h3>
              {drivers.filter(d => d.available).map(driver => (
                <div
                  key={driver.id}
                  onClick={() => assignDriver(driver.name)}
                  style={{
                    padding: '15px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    marginBottom: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#2e7d32';
                    e.currentTarget.style.backgroundColor = '#e8f5e9';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e0e0e0';
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  🚚 {driver.name}
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowAssignModal(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

const modalStyles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  modal: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '90vh',
    overflow: 'auto'
  }
};

export default ManageOrders;
