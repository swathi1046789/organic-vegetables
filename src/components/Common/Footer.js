import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            We provide fresh, organic vegetables directly from farms to your doorstep.
            Quality and health are our top priorities.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/consumer/vegetables">Shop</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>📧 Email: info@organicveggies.com</p>
          <p>📱 Phone: +1 (555) 123-4567</p>
          <p>📍 Address: 123 Organic St, Green City</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#facebook" className="social-icon">📘</a>
            <a href="#twitter" className="social-icon">🐦</a>
            <a href="#instagram" className="social-icon">📷</a>
            <a href="#youtube" className="social-icon">▶️</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Organic Vegetables Online Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
