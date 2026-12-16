import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ userType }) => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🥬</span>
          Organic Vegetables Store
        </Link>

        <div className="navbar-menu">
          {!isLoggedIn ? (
            <>
              <Link to="/" className="navbar-link">Home</Link>
              <Link to="/login" className="navbar-link">Login</Link>
              <Link to="/register" className="navbar-link btn-nav-register">Register</Link>
            </>
          ) : (
            <>
              {userType === 'admin' && (
                <>
                  <Link to="/admin/dashboard" className="navbar-link">Dashboard</Link>
                  <Link to="/admin/vegetables" className="navbar-link">Vegetables</Link>
                  <Link to="/admin/orders" className="navbar-link">Orders</Link>
                  <Link to="/admin/drivers" className="navbar-link">Drivers</Link>
                  <Link to="/admin/customers" className="navbar-link">Customers</Link>
                </>
              )}

              {userType === 'consumer' && (
                <>
                  <Link to="/consumer/dashboard" className="navbar-link">Dashboard</Link>
                  <Link to="/consumer/vegetables" className="navbar-link">Shop</Link>
                  <Link to="/consumer/cart" className="navbar-link">
                    <span className="cart-icon">🛒</span> Cart
                  </Link>
                  <Link to="/consumer/orders" className="navbar-link">My Orders</Link>
                  <Link to="/consumer/subscription" className="navbar-link">Subscription</Link>
                </>
              )}

              {userType === 'driver' && (
                <>
                  <Link to="/driver/dashboard" className="navbar-link">Dashboard</Link>
                  <Link to="/driver/orders" className="navbar-link">Assigned Orders</Link>
                  <Link to="/driver/history" className="navbar-link">Delivery History</Link>
                </>
              )}

              <div className="navbar-user">
                <span className="user-name">👤 {userName}</span>
                <button onClick={handleLogout} className="btn-logout">Logout</button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
