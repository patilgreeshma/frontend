import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} LaunchPad. All rights reserved.</p>
        <div className="footer-socials">
          <a href="#twitter">Twitter</a>
          <a href="#github">GitHub</a>
          <a href="#linkedin">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}