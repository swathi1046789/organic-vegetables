import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import './AdminDashboard.css';

const ManageVegetables = () => {
  const [vegetables, setVegetables] = useState([
    { id: 1, name: 'Organic Tomatoes', price: 3.99, unit: 'kg', stock: 50, available: true, image: '🍅' },
    { id: 2, name: 'Fresh Spinach', price: 2.49, unit: 'bunch', stock: 30, available: true, image: '🥬' },
    { id: 3, name: 'Carrots', price: 1.99, unit: 'kg', stock: 45, available: true, image: '🥕' },
    { id: 4, name: 'Broccoli', price: 3.49, unit: 'piece', stock: 25, available: true, image: '🥦' },
    { id: 5, name: 'Bell Peppers', price: 4.99, unit: 'kg', stock: 20, available: true, image: '🫑' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingVeg, setEditingVeg] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    unit: 'kg',
    stock: '',
    description: '',
    image: '🥬'
  });

  const handleAddNew = () => {
    setEditingVeg(null);
    setFormData({
      name: '',
      price: '',
      unit: 'kg',
      stock: '',
      description: '',
      image: '🥬'
    });
    setShowModal(true);
  };

  const handleEdit = (veg) => {
    setEditingVeg(veg);
    setFormData({
      name: veg.name,
      price: veg.price,
      unit: veg.unit,
      stock: veg.stock,
      description: veg.description || '',
      image: veg.image
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this vegetable?')) {
      setVegetables(vegetables.filter(v => v.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingVeg) {
      // Update existing
      setVegetables(vegetables.map(v =>
        v.id === editingVeg.id
          ? { ...v, ...formData, price: parseFloat(formData.price), stock: parseInt(formData.stock) }
          : v
      ));
    } else {
      // Add new
      const newVeg = {
        id: vegetables.length + 1,
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        available: true
      };
      setVegetables([...vegetables, newVeg]);
    }
    setShowModal(false);
  };

  const toggleAvailability = (id) => {
    setVegetables(vegetables.map(v =>
      v.id === id ? { ...v, available: !v.available } : v
    ));
  };

  return (
    <div className="dashboard">
      <Navbar userType="admin" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Manage Vegetables</h1>
          <p>Add, update, or remove vegetables from your inventory</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <button onClick={handleAddNew} className="btn btn-primary">
            + Add New Vegetable
          </button>
        </div>

        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Unit</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vegetables.map(veg => (
                <tr key={veg.id}>
                  <td style={{ fontSize: '32px' }}>{veg.image}</td>
                  <td>{veg.name}</td>
                  <td>${veg.price}</td>
                  <td>{veg.unit}</td>
                  <td>{veg.stock}</td>
                  <td>
                    <button
                      onClick={() => toggleAvailability(veg.id)}
                      className={`btn ${veg.available ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ padding: '5px 10px', fontSize: '12px' }}
                    >
                      {veg.available ? 'Available' : 'Unavailable'}
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleEdit(veg)}
                      className="btn btn-secondary"
                      style={{ marginRight: '10px', padding: '5px 10px' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(veg.id)}
                      className="btn btn-danger"
                      style={{ padding: '5px 10px' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h2>{editingVeg ? 'Edit Vegetable' : 'Add New Vegetable'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Vegetable Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Unit</label>
                <select
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                >
                  <option value="kg">Kilogram (kg)</option>
                  <option value="piece">Piece</option>
                  <option value="bunch">Bunch</option>
                  <option value="pack">Pack</option>
                </select>
              </div>

              <div className="form-group">
                <label>Stock Quantity</label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Icon/Emoji</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="Enter emoji (e.g., 🥬)"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  placeholder="Enter vegetable description"
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="submit" className="btn btn-primary">
                  {editingVeg ? 'Update' : 'Add'} Vegetable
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

export default ManageVegetables;
