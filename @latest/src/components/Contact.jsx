import  { useState } from 'react';
import { content } from '../data/content';
import SpecularButton from '../component/SpecularButton';
import { Mail, Phone, Globe, AlertCircle, CheckCircle } from 'lucide-react';
import ScrollReveal from '../component/ScrollReveal';
import './Contact.css';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const Contact = () => {
  const { contact } = content;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const subjectOptions = ['Job Opportunity', 'Freelance VAPT', 'Consultation', 'Other'];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject) newErrors.subject = 'Please select a subject';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitStatus(null);

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          topic: formData.subject,
          message: formData.message.trim(),
          subject: "New message from Sujal's portfolio",
          botcheck: '',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        // keep what the visitor typed so they can retry
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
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
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info-col">
              <div>
                <div className="section-header">
                  <span className="section-divider"></span>
                  <h2 className="font-display section-title">{contact.title}</h2>
                </div>

                <p className="contact-tagline">
                  {contact.tagline}
                </p>

                <div className="contact-links-list">
                  {[
                    { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
                    { icon: Phone, label: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, '')}` },
                    { icon: Globe, label: contact.linkedin, href: `https://${contact.linkedin}` },
                  ].map((item, idx) => (
                    <a key={idx} href={item.href} className="contact-link-row">
                      <item.icon size={20} className="contact-icon" />
                      <span className="contact-link-label">{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-back-top">
                <a href="#" className="back-top-link">Back to top</a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              {submitStatus === 'success' ? (
                <div className="success-state" role="status" aria-live="polite">
                  <CheckCircle size={48} className="success-icon" />
                  <h3 className="font-display success-title">Message Sent</h3>
                  <p className="success-desc">
                    Thank you for reaching out. I'll get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitStatus(null)}
                    className="reset-form-btn"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="form-container">
                  {submitStatus === 'error' && (
                    <div className="error-alert" role="alert">
                      <AlertCircle size={20} className="error-alert-icon" />
                      <div>
                        <h4 className="error-alert-title">Submission failed</h4>
                        <p className="error-alert-desc">
                          There was an error sending your message. Please try again or contact me directly via email.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Full Name <span className="req-star">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="e.g. Hiring Manager"
                      required
                    />
                    {errors.name && (
                      <span className="field-error">{errors.name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address <span className="req-star">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="name@company.com"
                      required
                    />
                    {errors.email && (
                      <span className="field-error">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      Subject <span className="req-star">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-input form-select"
                      required
                    >
                      <option value="">Select a topic</option>
                      {subjectOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.subject && (
                      <span className="field-error">{errors.subject}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Message <span className="req-star">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="form-input form-textarea"
                      placeholder="Tell me about your security needs..."
                      required
                    />
                    {errors.message && (
                      <span className="field-error">{errors.message}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="submit-btn"
                  >
                    {submitting ? (
                      <>
                        <span className="spinner">⟳</span>
                        Sending…
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="spam-trap"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                  <SpecularButton
                    size="sm"
                    tint="#D2191F"
                    tintOpacity={0.04}
                    textColor="#FFFFFF"
                    lineColor="#D2191F"
                    baseColor="#525252"
                    intensity={1}
                    onClick={() => window.location.hash = '#contact'}
                    style={{ marginTop: '1.5rem', width: 'auto' }}
                  >
                    Connect on LinkedIn
                  </SpecularButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default Contact;
