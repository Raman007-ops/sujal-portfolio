import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { content } from '../data/content';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = content.header.navLinks;

  return (
    <nav className={`navbar-fixed ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="font-display navbar-logo">
          {content.header.logo}
        </a>

        {/* Desktop Nav */}
        <div className="desktop-nav">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-mono-tech nav-link"
            >
              {item.name}
            </a>
          ))}
          <div className="status-badge-container">
            <div className="status-dot"></div>
            <span className="font-mono-tech status-text">
              {content.header.statusTag}
            </span>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-overlay ${isOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="font-display mobile-nav-link"
            >
              {item.name}
            </a>
          ))}
          <div className="mobile-status-container">
            <div className="status-dot"></div>
            <span className="font-mono-tech mobile-status-text">
              {content.header.statusTag}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
