import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <div className="footer-socials">
          <a
            href="https://github.com/mzaid212005"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="GitHub"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/mohammed-zaid-a9982b339/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="LinkedIn"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href="mailto:mzaid212005@gmail.com"
            className="social-icon-btn"
            title="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Designed & Engineered by <span className="gradient-text" style={{ fontWeight: 700 }}>Mohammed Zaid</span>
        </p>

        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
          Adichunchanagiri Institute of Technology • Computer Science & Engineering (2023 - 2027)
        </p>

        <button
          onClick={scrollToTop}
          className="btn btn-secondary"
          style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', marginTop: '0.5rem' }}
        >
          Back to Top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
