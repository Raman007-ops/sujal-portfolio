import React from 'react';
import { content } from '../data/content';
import { Globe, Mail, ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { footer } = content;

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-left font-mono-tech">
            <span>{footer.copyright}</span>
            <span className="footer-dot"></span>
            <span>Cybersecurity · Kolkata</span>
          </div>

          <div className="footer-right">
            <a
              href="https://linkedin.com/in/sujal-bakuli"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <Globe size={20} />
            </a>
            <a
              href="mailto:sujalbakuli14@gmail.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="#"
              className="footer-back-to-top"
            >
              <span className="font-mono-tech back-to-top-text">Back to top</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
