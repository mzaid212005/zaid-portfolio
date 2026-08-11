import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Radio, Satellite, Rocket, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY || '638de8a6-3219-4e5c-8b2b-c0d44148342d';

    try {
      if (serviceId && templateId && publicKey) {
        // Option 1: EmailJS
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            reply_to: formData.email,
            to_email: 'mzaid212005@gmail.com',
            subject: formData.subject,
            message: formData.message,
          },
          publicKey
        );
      } else if (web3Key) {
        // Option 2: Web3Forms
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: web3Key,
            name: formData.name,
            email: formData.email,
            subject: `[Portfolio Transmission] ${formData.subject}`,
            message: formData.message,
          })
        });
        const data = await res.json();
        if (!data.success) {
          throw new Error(data.message || 'Web3Forms transmission failed.');
        }
      } else {
        // Option 3: FormSubmit direct endpoint
        const res = await fetch('https://formsubmit.co/ajax/mzaid212005@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _replyto: formData.email,
            _subject: `[Portfolio Transmission] ${formData.subject}`,
            message: formData.message,
            _template: 'table'
          })
        });

        const data = await res.json();
        if (!res.ok || data.success === 'false') {
          throw new Error(data.message || 'FormSubmit transmission failed.');
        }
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 }
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Transmission failed:', error);
      setIsSubmitting(false);
      setErrorMessage(
        error?.text || error?.message || 'Transmission failed. Please check your spam folder or email directly to mzaid212005@gmail.com.'
      );
    }
  };

  return (
    <section id="contact" className="section-padding container">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <Radio size={28} color="#00f2fe" />
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Establish Mission <span className="gradient-text">Connection</span>
          </h2>
        </div>
        <p className="section-subtitle">
          Ready to launch new software projects, collaborate on artificial intelligence solutions, or discuss software engineering opportunities? Transmission open!
        </p>

        <div className="contact-grid">
          {/* Direct Telemetry Cards */}
          <div className="glass-card contact-info-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Satellite size={22} color="#00f2fe" />
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700 }}>
                Direct Comms Frequency
              </h3>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Mail size={22} />
              </div>
              <div className="contact-text">
                <h5>Direct Mission Email</h5>
                <a href="mailto:mzaid212005@gmail.com">mzaid212005@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(255, 0, 127, 0.12)', color: '#ff66b2' }}>
                <Phone size={22} />
              </div>
              <div className="contact-text">
                <h5>Voice & Signal Line</h5>
                <a href="tel:+918310269719">+91 8310269719</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(0, 245, 160, 0.12)', color: '#00f5a0' }}>
                <MapPin size={22} />
              </div>
              <div className="contact-text">
                <h5>Base Station Location</h5>
                <p>Adichunchanagiri Institute of Technology, India</p>
              </div>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <h5 style={{ fontSize: '0.85rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '1px' }}>
                Orbital Profiles
              </h5>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a
                  href="https://github.com/mzaid212005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="GitHub Profile"
                >
                  <GithubIcon size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammed-zaid-a9982b339/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Telemetry Form */}
          <form className="glass-card contact-form" onSubmit={handleSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Rocket size={22} color="#ff007f" />
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700 }}>
                Transmit Message
              </h3>
            </div>

            {errorMessage && (
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(255, 77, 77, 0.1)', border: '1px solid rgba(255, 77, 77, 0.3)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ff6666', fontSize: '0.85rem' }}>
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{errorMessage}</span>
              </div>
            )}

            {isSubmitted ? (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(0, 245, 160, 0.08)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0, 245, 160, 0.3)' }}>
                <CheckCircle2 size={48} color="#00f5a0" style={{ margin: '0 auto 1rem' }} />
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Transmission Received!</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
                  Thank you for reaching out, Mohammed Zaid will initiate contact shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsSubmitted(false)}
                  style={{ fontSize: '0.85rem' }}
                >
                  Send Another Transmission
                </button>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Signal Topic / Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Role Discussion"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message Data</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your transmission message here..."
                    className="form-textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                >
                  {isSubmitting ? (
                    'Transmitting Message...'
                  ) : (
                    <>
                      Transmit Message <Send size={18} />
                    </>
                  )}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
