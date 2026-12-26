import { useState, useEffect } from 'react';
import { content } from '../data/content';
import ScrollReveal from '../component/ScrollReveal';
import './Certifications.css';

const Certifications = () => {
  const { certifications } = content;
  const [selectedCert, setSelectedCert] = useState(null);

  // Handle ESC key and focus trapping / click outside for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedCert) {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const handleCardClick = (cert) => {
    if (!cert.file) return; // Non-clickable plain text cards (orphan cards without files)

    // PDFs open in new tab per requirement
    if (cert.file.toLowerCase().endsWith('.pdf')) {
      window.open(cert.file, '_blank', 'noopener,noreferrer');
    } else {
      // Images open in a full-size modal
      setSelectedCert(cert);
    }
  };

  return (
    <ScrollReveal
      mode="enter"
      effect="rise"
      stagger={0.05}
      duration={0.8}
      baseOpacity={0}
      baseRotation={0}
      blurStrength={0}
      enableBlur={false}
    >
      <section id="certifications" className="certifications-section">
        <div className="container">
          <div className="section-header">
            <span className="section-divider"></span>
            <h2 className="font-display section-title">{certifications.title}</h2>
          </div>

          <ul className="certifications-list">
            {certifications.items.map((cert, idx) => {
              const isClickable = Boolean(cert.file);
              return (
                <li key={idx} className="cert-item-wrapper">
                  <div
                    role={isClickable ? "button" : undefined}
                    tabIndex={isClickable ? 0 : undefined}
                    onClick={() => handleCardClick(cert)}
                    onKeyDown={(e) => {
                      if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        handleCardClick(cert);
                      }
                    }}
                    className={`cert-item ${isClickable ? 'clickable' : 'plain'}`}
                    aria-label={isClickable ? `View certificate: ${cert.title}` : cert.title}
                  >
                    <div className="cert-meta-info">
                      <span className="cert-title">{cert.title}</span>
                      <span className="cert-details">{cert.issuer} • {cert.date}</span>
                    </div>
                    {isClickable && (
                      <span className="cert-action-hint">
                        {cert.file.toLowerCase().endsWith('.pdf') ? 'Open PDF ↗' : 'View Image ↗'}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Modal for Image Certificates */}
        {selectedCert && (
          <div
            className="cert-modal-overlay"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="cert-modal-header">
                <h3>{selectedCert.title}</h3>
                <button
                  className="cert-modal-close"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close modal"
                >
                  &times;
                </button>
              </div>
              <div className="cert-modal-body">
                <img src={selectedCert.file} alt={selectedCert.title} className="cert-modal-image" />
              </div>
              <div className="cert-modal-footer">
                <span>{selectedCert.issuer} — {selectedCert.date}</span>
                <a
                  href={selectedCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-new-tab-link"
                >
                  Open in new tab ↗
                </a>
              </div>
            </div>
          </div>
        )}
      </section>
    </ScrollReveal>
  );
};

export default Certifications;
