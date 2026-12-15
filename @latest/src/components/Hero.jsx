import React from 'react';
import { content } from '../data/content';
import { MapPin, Mail, Phone, ArrowDownRight } from 'lucide-react';
import ShapeGrid from '../component/ShapeGrid.jsx';
import './Hero.css';

const Hero = () => {
  const { hero } = content;

  return (
    <section className="hero-section">
      <div className="hero-bg-canvas">
        <ShapeGrid
          shape="square"
          cellSize={40}
          lineWidth={1}
          direction="diagonal"
          speed={0.5}
          lineColor="#2a2734"
          hoverColor="#D2191F"
          opacity={0.3}
        />
      </div>

      {/* Background Typography */}
      <div className="hero-bg-text-wrapper">
        <h2 className="font-display hero-bg-text">
          CYBERSECURITY
        </h2>
      </div>

      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="font-mono-tech hero-label">
              <span className="hero-label-line"></span>
              {hero.label}
            </span>

            <h1 className="font-display hero-title">
              {hero.name.split(' ').map((word, i) => (
                <span key={i} className="hero-title-word">{word}</span>
              ))}
            </h1>

            <p className="font-display hero-subtitle">
              {hero.subtitle}
            </p>

            <p className="hero-intro">
              {hero.intro}
            </p>

            <div className="hero-buttons">
              <a
                href={hero.buttons.primary.href}
                className="btn-primary"
              >
                {hero.buttons.primary.text}
                <ArrowDownRight size={18} />
              </a>
              <a
                href={hero.buttons.secondary.href}
                className="btn-secondary"
              >
                {hero.buttons.secondary.text}
              </a>
            </div>

            <div className="hero-meta">
              <div className="hero-meta-item">
                <MapPin size={14} className="icon-red" />
                {hero.location}
              </div>
              <div className="hero-meta-dot"></div>
              <a href={`mailto:${hero.email}`} className="hero-meta-link">
                <Mail size={14} className="icon-red" />
                {hero.email}
              </a>
              <div className="hero-meta-dot"></div>
              <a href={`tel:${hero.phone.replace(/\s+/g, '')}`} className="hero-meta-link">
                <Phone size={14} className="icon-red" />
                {hero.phone}
              </a>
            </div>
          </div>

          <div className="hero-image-col">
            <div className="hero-portrait-card">
              <div className="hero-portrait-frame"></div>
              <div className="hero-portrait-box">
                <span className="font-mono-tech hero-placeholder-text">PORTRAIT PLACEHOLDER</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
