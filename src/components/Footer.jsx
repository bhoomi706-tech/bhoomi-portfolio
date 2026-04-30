import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '3rem 0', textAlign: 'center', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Bhoomi. Designed with <span style={{ color: 'var(--neon-violet)' }}>futurism</span> in mind.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
