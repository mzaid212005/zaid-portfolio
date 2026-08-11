import React from 'react';
import { Briefcase, Calendar, MapPin, Building } from 'lucide-react';

export default function ExperienceSection() {
  const experiences = [
    {
      role: 'Full Stack Web Development Intern',
      company: 'Pantech Solutions (Pantech Prolabs India Pvt Ltd)',
      period: '30 Days Internship (Issued Jan 18, 2026)',
      type: 'Remote',
      points: [
        'Developed full stack web applications utilizing modern frontend and backend frameworks.',
        'Implemented RESTful APIs and integrated databases (MongoDB/MySQL) ensuring seamless data flow and functionality.',
        'Engineered highly responsive user interfaces and optimized web app rendering performance across multi-device viewports.'
      ]
    },
    {
      role: 'AI Intern',
      company: 'Ediglobe AI',
      period: 'Oct 2024 – Jan 2025',
      type: 'Remote',
      points: [
        'Engaged in machine learning projects focusing on data preprocessing, feature engineering, and predictive modeling.',
        'Implemented supervised ML algorithms to extract actionable analytics and insights from raw unstructured data streams.',
        'Evaluated model accuracy, hyperparameter tuning, and performance evaluation metrics.'
      ]
    }
  ];

  return (
    <section id="experience" className="section-padding container">
      <div>
        <h2 className="section-title">
          Internship <span className="gradient-text">Experience</span>
        </h2>
        <p className="section-subtitle">
          Hands-on professional experience building web platforms and machine learning systems in fast-paced tech environments.
        </p>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" />
              <div className="glass-card timeline-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <span className="tech-badge" style={{ background: 'rgba(0, 242, 254, 0.1)', color: 'var(--accent-cyan)' }}>
                    {exp.type}
                  </span>
                </div>
                <div className="timeline-company">{exp.company}</div>
                <div className="timeline-period">
                  <Calendar size={14} style={{ display: 'inline', marginRight: '4px' }} />
                  {exp.period}
                </div>
                <ul className="timeline-list">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
