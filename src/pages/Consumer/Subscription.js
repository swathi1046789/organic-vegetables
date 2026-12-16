import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import '../Admin/AdminDashboard.css';

const Subscription = () => {
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 1,
      name: 'Weekly Essentials',
      description: 'Get fresh vegetables every week',
      items: ['Tomatoes (1kg)', 'Spinach (1 bunch)', 'Carrots (1kg)', 'Broccoli (1 piece)'],
      price: 15.99,
      frequency: 'weekly',
      active: true,
      nextDelivery: '2024-01-20'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      name: 'Basic Box',
      description: 'Perfect for individuals',
      items: ['3 types of vegetables', '2-3 kg total'],
      price: 12.99,
      frequency: 'weekly'
    },
    {
      name: 'Family Box',
      description: 'Ideal for small families',
      items: ['5 types of vegetables', '4-5 kg total'],
      price: 19.99,
      frequency: 'weekly'
    },
    {
      name: 'Premium Box',
      description: 'For large families',
      items: ['8 types of vegetables', '8-10 kg total'],
      price: 29.99,
      frequency: 'weekly'
    }
  ];

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const confirmSubscription = () => {
    const newSubscription = {
      id: subscriptions.length + 1,
      ...selectedPlan,
      active: true,
      nextDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    setSubscriptions([...subscriptions, newSubscription]);
    setShowModal(false);
    alert('Subscription activated successfully! 🎉');
  };

  const cancelSubscription = (id) => {
    if (window.confirm('Are you sure you want to cancel this subscription?')) {
      setSubscriptions(subscriptions.map(sub =>
        sub.id === id ? { ...sub, active: false } : sub
      ));
    }
  };

  return (
    <div className="dashboard">
      <Navbar userType="consumer" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>📅 Subscription Plans</h1>
          <p>Subscribe for regular deliveries and save money!</p>
        </div>

        {/* Active Subscriptions */}
        {subscriptions.filter(sub => sub.active).length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>
              Your Active Subscriptions
            </h2>
            {subscriptions.filter(sub => sub.active).map(sub => (
              <div key={sub.id} className="card" style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: 'var(--primary-green)', marginBottom: '10px' }}>
                      {sub.name}
                    </h3>
                    <p style={{ color: 'var(--text-light)', marginBottom: '15px' }}>
                      {sub.description}
                    </p>
                    <div style={{ marginBottom: '15px' }}>
                      <strong>Includes:</strong>
                      <ul style={{ marginTop: '10px', marginLeft: '20px' }}>
                        {sub.items.map((item, index) => (
                          <li key={index} style={{ color: 'var(--text-dark)', marginBottom: '5px' }}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p style={{ color: 'var(--text-light)' }}>
                      <strong>Frequency:</strong> {sub.frequency}
                    </p>
                    <p style={{ color: 'var(--text-light)' }}>
                      <strong>Next Delivery:</strong> {sub.nextDelivery}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right', minWidth: '150px' }}>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--primary-green)', marginBottom: '10px' }}>
                      ${sub.price}
                    </p>
                    <p style={{ fontSize: '14px', color: 'var(--text-light)', marginBottom: '20px' }}>
                      per {sub.frequency}
                    </p>
                    <button
                      onClick={() => cancelSubscription(sub.id)}
                      className="btn btn-danger"
                    >
                      Cancel Subscription
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Available Plans */}
        <h2 style={{ color: 'var(--primary-green)', marginBottom: '20px' }}>
          Available Subscription Plans
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {plans.map((plan, index) => (
            <div
              key={index}
              className="card"
              style={{
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={{ fontSize: '60px', marginBottom: '15px' }}>📦</div>
              <h3 style={{ color: 'var(--primary-green)', marginBottom: '10px', fontSize: '24px' }}>
                {plan.name}
              </h3>
              <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>
                {plan.description}
              </p>
              <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                <strong>Includes:</strong>
                <ul style={{ marginTop: '10px', marginLeft: '20px' }}>
                  {plan.items.map((item, i) => (
                    <li key={i} style={{ color: 'var(--text-dark)', marginBottom: '5px' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--primary-green)', marginBottom: '5px' }}>
                ${plan.price}
              </p>
              <p style={{ fontSize: '14px', color: 'var(--text-light)', marginBottom: '20px' }}>
                per {plan.frequency}
              </p>
              <button
                onClick={() => handleSubscribe(plan)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Subscribe Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h2>Confirm Subscription</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>
              You are about to subscribe to <strong>{selectedPlan?.name}</strong> for ${selectedPlan?.price}/{selectedPlan?.frequency}.
            </p>
            <p style={{ marginBottom: '20px', color: '#666' }}>
              Your first delivery will be scheduled within 7 days.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={confirmSubscription} className="btn btn-primary">
                Confirm Subscription
              </button>
              <button onClick={() => setShowModal(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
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
    width: '90%'
  }
};

export default Subscription;
