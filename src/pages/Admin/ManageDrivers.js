import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import './AdminDashboard.css';

const ManageDrivers = () => {
  const [drivers, setDrivers] = useState([
    {
      id: 1,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1-555-0101',
      status: 'available',
      totalDeliveries: 145,
      rating: 4.8
    },
    {
      id: 2,
      name: 'Sarah Davis',
      email: 'sarah@example.com',
      phone: '+1-555-0102',
      status: 'busy',
      totalDeliveries: 132,
      rating: 4.9
    },
    {
      id: 3,
      name: 'Tom Anderson',
      email: 'tom@example.com',
      phone: '+1-555-0103',
      status: 'available',
      totalDeliveries: 98,
      rating: 4.7
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleAddDriver = () => {
    setFormData({ name: '', email: '', phone: '', password: '' });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDriver = {
      id: drivers.length + 1,
      ...formData,
      status: 'available',
      totalDeliveries: 0,
      rating: 5.0
    };
    setDrivers([...drivers, newDriver]);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this driver?')) {
      setDrivers(drivers.filter(d => d.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setDrivers(drivers.map(d =>
      d.id === id
        ? { ...d, status: d.status === 'available' ? 'busy' : 'available' }
        : d
    ));
  };

  return (
    <div className="dashboard">
      <Navbar userType="admin" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Manage Drivers</h1>
          <p>Add and manage delivery drivers</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <button onClick={handleAddDriver} className="btn btn-primary">
            + Add New Driver
          </button>
        </div>

        {/* Driver Stats */}
        <div className="stats-grid" style={{ marginBottom: '30px' }}>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>Total Drivers</h3>
              <p>{drivers.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Available</h3>
              <p>{drivers.filter(d => d.status === 'available').length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-info">
              <h3>On Delivery</h3>
              <p>{drivers.filter(d => d.status === 'busy').length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Total Deliveries</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map(driver => (
                <tr key={driver.id}>
                  <td>{driver.name}</td>
                  <td>{driver.email}</td>
                  <td>{driver.phone}</td>
                  <td>
                    <button
                      onClick={() => toggleStatus(driver.id)}
                      className={`btn ${driver.status === 'available' ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ padding: '5px 10px', fontSize: '12px' }}
                    >
                      {driver.status === 'available' ? '✅ Available' : '🚚 Busy'}
                    </button>
                  </td>
                  <td>{driver.totalDeliveries}</td>
                  <td>⭐ {driver.rating}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(driver.id)}
                      className="btn btn-danger"
                      style={{ padding: '5px 10px' }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Driver Modal */}
      {showModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h2>Add New Driver</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary">
                  Add Driver
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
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

export default ManageDrivers;
