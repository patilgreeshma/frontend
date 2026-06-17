import React from 'react';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h1>Build Your Next Idea Faster</h1>
        <p>A beautifully crafted template to kickstart your project. Stop wasting time on setup and start executing.</p>
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">Get Started</a>
          <a href="#features" className="btn btn-secondary">Learn More</a>
        </div>
      </div>
    </section>
  );
}