import React from 'react';

export default function Features() {
  const featuresList = [
    { id: 1, icon: '', title: 'Lightning Fast', desc: 'Optimized for maximum performance and speed.' },
    { id: 2, icon: '', title: 'Secure by Default', desc: 'Enterprise-grade security practices built right in.' },
    { id: 3, icon: '', title: 'Easy to Customize', desc: 'Change colors, fonts, and layouts in minutes.' }
  ];

  return (
    <section id="features" className="features-section">
      <h2>Why Choose Us?</h2>
      <p className="section-subtitle">Everything you need to scale your business.</p>
      <div className="features-grid">
        {featuresList.map(item => (
          <div key={item.id} className="feature-card">
            <span className="feature-icon">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}