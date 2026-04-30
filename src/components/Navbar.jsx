import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const Navbar = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Interests', 'Projects', 'Contact'];

  return (
    <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <a href="#home" className="nav-logo text-gradient">
          Bhoomi.
        </a>
        
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="nav-link"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', color: 'var(--text-main)', fontSize: '1.5rem', cursor: 'pointer', display: 'none' }}>
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
      
      {/* Mobile Menu CSS handled in index.css generally, but added inline display block logic if needed */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
          .nav-links {
            position: fixed; top: 70px; left: 0; right: 0;
            background: var(--bg-card); backdrop-filter: blur(16px);
            flex-direction: column; padding: 2rem;
            border-bottom: 1px solid var(--border-color);
            transform: translateY(-150%); transition: transform 0.3s ease;
          }
          .nav-links.open { transform: translateY(0); }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
