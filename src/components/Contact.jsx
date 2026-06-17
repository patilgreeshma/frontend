import React, { useState } from 'react';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Handle the submit logic here (e.g., API call)
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Stay in the Loop</h2>
      <p>Join our newsletter for updates, tips, and exclusive offers.</p>
      
      {submitted ? (
        <div className="success-message">🎉 Thanks for subscribing!</div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <button type="submit" className="btn btn-primary">Subscribe</button>
        </form>
      )}
    </section>
  );
}