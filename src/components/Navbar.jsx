import React, { useState } from 'react';
import { Mail, Menu, X, Code2, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import ResumeModal from './ResumeModal';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className="navbar">
        <a href="#" className="nav-brand">
          <Code2 size={22} color="#00f2fe" />
          <span>&lt;Mohammed Zaid /&gt;</span>
        </a>

        {/* Desktop Links */}
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Social Actions & Resume Modal Trigger */}
        <div className="nav-actions">
          <button
            onClick={() => setIsResumeModalOpen(true)}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            title="View Official Resume PDF"
          >
            <FileText size={15} color="#00f2fe" /> Resume
          </button>

          <a
            href="https://github.com/mzaid212005"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="GitHub Profile"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/mohammed-zaid-a9982b339/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="LinkedIn Profile"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href="mailto:mzaid212005@gmail.com"
            className="btn btn-primary"
            style={{ padding: '0.5rem 1.1rem', fontSize: '0.875rem' }}
          >
            <Mail size={15} /> Contact
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Resume Viewer Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </>
  );
}
