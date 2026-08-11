import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ExternalLink, FileText, BrainCircuit, Code, Rocket, Compass, Radio } from 'lucide-react';
import ResumeModal from './ResumeModal';

export default function HeroSection() {
  const titles = [
    'Full Stack Web Developer',
    'AI & Machine Learning Engineer',
    'Cyber-Forensics Specialist',
    'BE Computer Science Student @ AIT'
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const fullText = titles[currentTitleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText.length + 1 === fullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIndex]);

  return (
    <>
      <section className="hero-section container">
        <div className="hero-grid">
          {/* Left Column: Text & CTAs */}
          <div>
            <div className="hero-tag">
              <Rocket size={16} color="#00f2fe" /> Deep Space Tech Explorer • Adichunchanagiri Institute of Tech
            </div>

            <h1 className="hero-title">
              Pioneering <span className="gradient-text">Intelligent</span> Systems & Cosmic Web Architectures.
            </h1>

            <div className="hero-subtitle">
              Specializing in <span className="gradient-text-purple">{displayText}</span>
              <span className="cursor" style={{ animation: 'blink 1s infinite' }}>|</span>
            </div>

            <div className="hero-btns">
              <a href="#projects" className="btn btn-primary">
                Explore Space Projects <Rocket size={18} />
              </a>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="btn btn-secondary"
                style={{ borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}
              >
                <FileText size={18} /> View Mission Resume
              </button>

              <a
                href="https://github.com/mzaid212005"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub Repos <ExternalLink size={16} />
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className="hero-stats">
              <div className="stat-item">
                <h4>7.2</h4>
                <p>BE CSE CGPA</p>
              </div>
              <div className="stat-item">
                <h4>89%</h4>
                <p>GNN ML Accuracy</p>
              </div>
              <div className="stat-item">
                <h4>2</h4>
                <p>AI & Web Internships</p>
              </div>
              <div className="stat-item">
                <h4>6</h4>
                <p>National Hackathons</p>
              </div>
            </div>
          </div>

          {/* Right Column: Holographic Orbit Photo Card */}
          <div className="hero-image-wrapper">
            <div className="photo-card-frame">
              <img
                src="/images/zaid-portrait.jpg"
                alt="Mohammed Zaid Cosmic Avatar"
                className="photo-img"
              />

              <div className="floating-badge badge-top-left">
                <BrainCircuit size={18} color="#00f2fe" />
                <span>🛰️ GNN & Cyber-Forensics AI</span>
              </div>

              <div className="floating-badge badge-bottom-right">
                <Radio size={18} color="#ff007f" />
                <span>🌌 BE CSE Student @ AIT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
}
