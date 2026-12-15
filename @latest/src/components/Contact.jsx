import React, { useState } from 'react';
import { content } from '../data/content';
import { Mail, Phone, Globe, MapPin, Send, AlertCircle, CheckCircle } from 'lucide-react';
import './Contact.css';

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
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info-col">
            <div>
              <div className="section-header">
                <span className="font-mono-tech section-number">{contact.number}</span>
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
                    <span className="font-mono-tech contact-link-label">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-back-top">
              <a href="#" className="font-mono-tech back-top-link">BACK TO TOP ↑</a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            {submitStatus === 'success' ? (
              <div className="success-state">
                <CheckCircle size={48} className="success-icon" />
                <h3 className="font-display success-title">Message Sent</h3>
                <p className="success-desc">
                  Thank you for reaching out. I'll get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitStatus(null)}
                  className="font-mono-tech reset-form-btn"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form-container">
                {submitStatus === 'error' && (
                  <div className="error-alert">
                    <AlertCircle size={20} className="error-alert-icon" />
                    <div>
                      <h4 className="font-mono-tech error-alert-title">Submission failed</h4>
                      <p className="error-alert-desc">
                        There was an error sending your message. Please try again or contact me directly via email.
                      </p>
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="name" className="font-mono-tech form-label">
                    Full Name <span className="req-star">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="font-mono-tech form-input"
                    placeholder="e.g. Hiring Manager"
                    required
                  />
                  {errors.name && (
                    <span className="font-mono-tech field-error">{errors.name}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="font-mono-tech form-label">
                    Email Address <span className="req-star">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="font-mono-tech form-input"
                    placeholder="name@company.com"
                    required
                  />
                  {errors.email && (
                    <span className="font-mono-tech field-error">{errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="font-mono-tech form-label">
                    Subject <span className="req-star">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="font-mono-tech form-input form-select"
                    required
                  >
                    <option value="">Select a topic</option>
                    {subjectOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {errors.subject && (
                    <span className="font-mono-tech field-error">{errors.subject}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="font-mono-tech form-label">
                    Message <span className="req-star">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="font-mono-tech form-input form-textarea"
                    placeholder="Tell me about your security needs..."
                    required
                  />
                  {errors.message && (
                    <span className="font-mono-tech field-error">{errors.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="font-mono-tech submit-btn"
                >
                  {submitting ? (
                    <>
                      <span className="spinner">⟳</span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
