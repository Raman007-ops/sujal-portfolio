
import { content } from '../data/content';
import ShapeGrid from '../component/ShapeGrid.jsx';
import heroPortrait from '../assets/images/Hero.jpeg';
import './Hero.css';

const Hero = () => {
  const { hero } = content;

  return (
    <section className="hero-section">
      {/* Background Grid */}
      <div className="hero-bg-canvas">
        <ShapeGrid
          shape="square"
          cellSize={60}
          lineWidth={1}
          direction="diagonal"
          speed={0.3}
          lineColor="#1a1a1a"
          hoverColor="#333"
          opacity={0.5}
        />
      </div>

      {/* Monumental Name */}
      <h1 className="hero-name-monumental">
        <span className="line-1">SUJAL</span>
        <span className="line-2">BAKULI</span>
      </h1>

      {/* Portrait Slot */}
      <div className="hero-portrait-slot">
        <img src={heroPortrait} alt="Sujal Bakuli" className="hero-portrait-img" width="1447" height="1087" fetchPriority="high" />
      </div>

      {/* Corner Specs */}
      <div className="corner-spec top-left">
        <span className="spec-label">Focus</span>
        <span className="spec-value">SOC Monitoring, VAPT</span>
      </div>
      <div className="corner-spec top-right">
        <span className="spec-label">Location</span>
        <span className="spec-value">{hero.location}</span>
      </div>
      <div className="corner-spec bottom-left">
        <span className="spec-label">Status</span>
        <span className="spec-value">{content.header.availability}</span>
      </div>
      <div className="corner-spec bottom-right">
        <span className="spec-label">Contact</span>
        <span className="spec-value">sujalbakuli14@gmail.com</span>
      </div>

      {/* Frosted Glass Dock */}
      <div className="hero-dock">
        <div className="dock-identity">
          <span className="dock-name">Sujal Bakuli</span>
          <span className="dock-role">Cybersecurity Enthusiast</span>
        </div>
        <a href="#projects" className="dock-cta">
          View Projects ↗
        </a>
      </div>
    </section>
  );
};

export default Hero;
