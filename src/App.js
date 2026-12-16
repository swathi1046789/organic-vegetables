import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Common Components
import HomePage from './pages/HomePage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

// Admin Components
import AdminDashboard from './pages/Admin/AdminDashboard';
import ManageVegetables from './pages/Admin/ManageVegetables';
import ManageOrders from './pages/Admin/ManageOrders';
import ManageDrivers from './pages/Admin/ManageDrivers';
import ManageCustomers from './pages/Admin/ManageCustomers';

// Consumer Components
import ConsumerDashboard from './pages/Consumer/ConsumerDashboard';
import VegetablesList from './pages/Consumer/VegetablesList';
import Cart from './pages/Consumer/Cart';
import OrderHistory from './pages/Consumer/OrderHistory';
import Subscription from './pages/Consumer/Subscription';

// Driver Components
import DriverDashboard from './pages/Driver/DriverDashboard';
import AssignedOrders from './pages/Driver/AssignedOrders';
import DeliveryHistory from './pages/Driver/DeliveryHistory';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/vegetables" element={<ManageVegetables />} />
          <Route path="/admin/orders" element={<ManageOrders />} />
          <Route path="/admin/drivers" element={<ManageDrivers />} />
          <Route path="/admin/customers" element={<ManageCustomers />} />

          {/* Consumer Routes */}
          <Route path="/consumer/dashboard" element={<ConsumerDashboard />} />
          <Route path="/consumer/vegetables" element={<VegetablesList />} />
          <Route path="/consumer/cart" element={<Cart />} />
          <Route path="/consumer/orders" element={<OrderHistory />} />
          <Route path="/consumer/subscription" element={<Subscription />} />

          {/* Driver Routes */}
          <Route path="/driver/dashboard" element={<DriverDashboard />} />
          <Route path="/driver/orders" element={<AssignedOrders />} />
          <Route path="/driver/history" element={<DeliveryHistory />} />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
