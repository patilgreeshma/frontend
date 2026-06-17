import React from 'react';

export default function Testimonials() {
  const reviews = [
    { id: 1, name: 'Sarah Jenkins', role: 'CEO at TechStart', text: 'This saved us weeks of development time. Highly recommended!' },
    { id: 2, name: 'Alex Rivera', role: 'Product Designer', text: 'The cleanest codebase I have worked with in a long time.' }
  ];

  return (
    <section id="testimonials" className="testimonials-section">
      <h2>What People Are Saying</h2>
      <div className="testimonials-grid">
        {reviews.map(review => (
          <div key={review.id} className="testimonial-card">
            <p className="review-text">"{review.text}"</p>
            <div className="review-author">
              <strong>{review.name}</strong>
              <span>{review.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}