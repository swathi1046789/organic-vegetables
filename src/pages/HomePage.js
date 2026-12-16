import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>🌿 Fresh Organic Vegetables</h1>
          <p>Farm-fresh vegetables delivered straight to your doorstep</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn-hero btn-hero-primary">
              Get Started
            </Link>
            <Link to="/consumer/vegetables" className="btn-hero btn-hero-secondary">
              Browse Vegetables
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🥬</div>
            <h3>100% Organic</h3>
            <p>All our vegetables are certified organic, grown without harmful pesticides or chemicals.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your fresh vegetables delivered within 24 hours of placing your order.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Direct from farmers to you, cutting out middlemen for the best possible prices.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>Farm Fresh</h3>
            <p>Harvested daily to ensure maximum freshness and nutritional value.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Subscriptions</h3>
            <p>Subscribe for regular deliveries and never run out of fresh vegetables.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Quality Assured</h3>
            <p>Every vegetable is hand-picked and quality-checked before delivery.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Register</h3>
            <p>Create your free account in just a few seconds</p>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <h3>Browse & Select</h3>
            <p>Choose from our wide variety of fresh organic vegetables</p>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <h3>Place Order</h3>
            <p>Add items to cart and place your order</p>
          </div>

          <div className="step">
            <div className="step-number">4</div>
            <h3>Get Delivered</h3>
            <p>Receive fresh vegetables at your doorstep</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <h2>Start Your Healthy Journey Today!</h2>
        <p>Join thousands of happy customers enjoying fresh organic vegetables</p>
        <Link to="/register" className="btn-hero btn-hero-primary">
          Sign Up Now
        </Link>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
