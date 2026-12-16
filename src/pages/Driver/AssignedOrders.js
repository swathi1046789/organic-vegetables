import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import '../Admin/AdminDashboard.css';

const AssignedOrders = () => {
  const [orders, setOrders] = useState([
    {
      id: 1002,
      customerName: 'Jane Smith',
      customerPhone: '+1-555-1002',
      address: '456 Oak Ave, Town',
      items: [
        { name: 'Carrots', quantity: 3, unit: 'kg' },
        { name: 'Broccoli', quantity: 2, unit: 'pieces' }
      ],
      total: 12.95,
      status: 'assigned',
      assignedTime: '09:30 AM'
    },
    {
      id: 1005,
      customerName: 'John Doe',
      customerPhone: '+1-555-1001',
      address: '123 Main St, City',
      items: [
        { name: 'Tomatoes', quantity: 2, unit: 'kg' },
        { name: 'Spinach', quantity: 1, unit: 'bunch' }
      ],
      total: 10.47,
      status: 'in_delivery',
      assignedTime: '10:00 AM'
    },
    {
      id: 1007,
      customerName: 'Bob Wilson',
      customerPhone: '+1-555-1003',
      address: '789 Pine Rd, Village',
      items: [
        { name: 'Bell Peppers', quantity: 1, unit: 'kg' },
        { name: 'Cucumbers', quantity: 2, unit: 'kg' }
      ],
      total: 9.57,
      status: 'assigned',
      assignedTime: '11:00 AM'
    }
  ]);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const startDelivery = (orderId) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: 'in_delivery' } : order
    ));
  };

  const completeDelivery = (orderId) => {
    if (window.confirm('Confirm delivery completion?')) {
      setOrders(orders.map(order =>
        order.id === orderId ? { ...order, status: 'delivered' } : order
      ));
      alert('Delivery marked as completed! ✅');
    }
  };

  const viewDetails = (order) => {
    setSelectedOrder(order);
    setShowDetailsModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'assigned': return '#2196f3';
      case 'in_delivery': return '#9c27b0';
      case 'delivered': return '#4caf50';
      default: return '#666';
    }
  };

  const activeOrders = orders.filter(o => o.status !== 'delivered');

  return (
    <div className="dashboard">
      <Navbar userType="driver" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>📦 Assigned Orders</h1>
          <p>Manage your delivery assignments</p>
        </div>

        {/* Order Stats */}
        <div className="stats-grid" style={{ marginBottom: '30px' }}>
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <h3>Pending Pickup</h3>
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
              <h3>Completed</h3>
              <p>{orders.filter(o => o.status === 'delivered').length}</p>
            </div>
          </div>
        </div>

        {activeOrders.length > 0 ? (
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Items</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeOrders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{order.customerPhone}</td>
                    <td>{order.address}</td>
                    <td>{order.items.length} items</td>
                    <td>
                      <span style={{
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: getStatusColor(order.status)
                      }}>
                        {order.status === 'in_delivery' ? 'In Delivery' : 'Assigned'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => viewDetails(order)}
                          className="btn btn-secondary"
                          style={{ padding: '5px 10px', fontSize: '12px' }}
                        >
                          Details
                        </button>
                        {order.status === 'assigned' && (
                          <button
                            onClick={() => startDelivery(order.id)}
                            className="btn btn-primary"
                            style={{ padding: '5px 10px', fontSize: '12px' }}
                          >
                            Start Delivery
                          </button>
                        )}
                        {order.status === 'in_delivery' && (
                          <button
                            onClick={() => completeDelivery(order.id)}
                            className="btn btn-primary"
                            style={{
                              padding: '5px 10px',
                              fontSize: '12px',
                              backgroundColor: '#4caf50'
                            }}
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '80px', marginBottom: '20px' }}>📦</div>
            <h2 style={{ color: 'var(--text-dark)', marginBottom: '10px' }}>
              No active orders
            </h2>
            <p style={{ color: 'var(--text-light)' }}>
              You have no assigned deliveries at the moment
            </p>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {showDetailsModal && selectedOrder && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>
              Order Details #{selectedOrder.id}
            </h2>
            
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '10px' }}>Customer Information</h3>
              <p><strong>Name:</strong> {selectedOrder.customerName}</p>
              <p><strong>Phone:</strong> {selectedOrder.customerPhone}</p>
              <p><strong>Address:</strong> {selectedOrder.address}</p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '10px' }}>Order Items</h3>
              {selectedOrder.items.map((item, index) => (
                <div
                  key={index}
                  style={{
                    padding: '10px',
                    backgroundColor: 'var(--bg-green)',
                    borderRadius: '5px',
                    marginBottom: '8px'
                  }}
                >
                  <strong>{item.name}</strong> - {item.quantity} {item.unit}
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ marginBottom: '10px' }}>Order Total</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary-green)' }}>
                ${selectedOrder.total.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => setShowDetailsModal(false)}
              className="btn btn-primary"
            >
              Close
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
    maxWidth: '600px',
    width: '90%',
    maxHeight: '90vh',
    overflow: 'auto'
  }
};

export default AssignedOrders;
