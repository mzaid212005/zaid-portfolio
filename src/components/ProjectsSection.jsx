import React, { useState } from 'react';
import { ExternalLink, Sparkles, Layers, ShieldAlert, HeartPulse, Building2, Code2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'cyber-forensics',
      title: 'Nex Gen Cyber-Forensic Intelligence Ecosystem',
      category: 'AI / Machine Learning & Security',
      year: '2026',
      icon: <ShieldAlert size={24} color="#00f2fe" />,
      shortDesc: 'AI-powered ecosystem processing 1,000+ forensic text records for threat detection using SVM, Random Forest, & Graph Neural Networks (89% accuracy).',
      fullDescription: 'An enterprise-grade cyber-forensic intelligence suite engineered to analyze voluminous, unstructured investigation logs and reconstruct complex attack pathways in real-time.',
      highlights: [
        'Processed 1,000+ forensic text records for automated threat extraction & anomaly detection.',
        'Implemented Machine Learning (SVM, Random Forest) & Graph Neural Networks (GNN) achieving 89% classification accuracy.',
        'Integrated NLP pipelines for parsing unstructured evidence logs and natural language querying.',
        'Developed a responsive Flask Web Dashboard featuring visual risk scoring, interactive timeline reconstruction, and graph network rendering.'
      ],
      tech: ['Python', 'Machine Learning', 'GNN', 'NLP', 'Flask', 'SVM', 'Random Forest'],
      github: 'https://github.com/mzaid212005/Cyber-Forensic-Intelligence',
      liveDemo: null
    },
    {
      id: 'civic-issue',
      title: 'AI Based Civic Issue Reporting & Resolution System',
      category: 'Full Stack & AI Web Platform',
      year: '2026',
      icon: <Building2 size={24} color="#00f5a0" />,
      shortDesc: 'Smart civic complaint platform enabling citizens to report infrastructure issues with automated ML/NLP categorization & administrative dispatch analytics.',
      fullDescription: 'A smart-city initiative web platform connecting citizens directly with municipal authorities to streamline civic issue reporting, automated priority scoring, and workflow tracking.',
      highlights: [
        'Empowered citizens to report road damage, waste management problems, and public infrastructure defects.',
        'Engineered an administrative dashboard for authorities to track complaints, monitor resolution metrics, and dispatch work orders.',
        'Utilized Machine Learning and NLP pipelines to automatically categorize, extract urgency levels, and prioritize complaints.'
      ],
      tech: ['Python', 'ML', 'NLP', 'ReactJS', 'NodeJS', 'MongoDB', 'Express'],
      github: 'https://github.com/mzaid212005/AI-Civic-Issue-Reporting',
      liveDemo: null
    },
    {
      id: 'vyze-mental-health',
      title: 'Vyze – Digital Psychological Intervention System',
      category: 'Healthcare & Mental Wellness AI',
      year: '2026',
      icon: <HeartPulse size={24} color="#e100ff" />,
      shortDesc: 'Comprehensive psychological intervention platform tracking user stress & mood with AI wellness recommendations & clinician analytics.',
      fullDescription: 'Vyze is a digital psychological health platform engineered to bridge the gap between individual stress tracking and clinical therapy support.',
      highlights: [
        'Developed a mental health monitoring application for tracking mood dynamics, stress levels, and emotional wellness indicators.',
        'Implemented AI-driven personalized wellness recommendations and continuous intervention support features.',
        'Built dedicated analytics dashboards for medical professionals to monitor patient trends and deliver tailored counseling.'
      ],
      tech: ['ReactJS', 'NodeJS', 'MongoDB', 'Python', 'Machine Learning', 'Express'],
      github: 'https://github.com/mzaid212005/Vyze-Mental-Health',
      liveDemo: null
    }
  ];

  return (
    <section id="projects" className="section-padding container">
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
          <div>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span> & Repositories
            </h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Real-world applications combining artificial intelligence, natural language processing, graph neural networks, and modern full-stack web architectures.
            </p>
          </div>

          <a
            href="https://github.com/mzaid212005?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ marginBottom: '1.5rem' }}
          >
            <GithubIcon size={18} /> View All GitHub Repos
          </a>
        </div>

        <div className="projects-grid" style={{ marginTop: '2rem' }}>
          {projects.map((proj) => (
            <div key={proj.id} className="glass-card project-card">
              <div className="project-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="skill-icon" style={{ width: '42px', height: '42px' }}>
                    {proj.icon}
                  </div>
                  <div>
                    <span className="project-year">{proj.year}</span>
                  </div>
                </div>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="View Dedicated Repository on GitHub"
                  style={{ width: '36px', height: '36px' }}
                >
                  <GithubIcon size={16} />
                </a>
              </div>

              <div style={{ padding: '0 1.75rem' }}>
                <h3 className="project-title">{proj.title}</h3>
              </div>

              <p className="project-desc">{proj.shortDesc}</p>

              <div className="project-tech">
                {proj.tech.slice(0, 4).map((t) => (
                  <span key={t} className="tech-badge">
                    {t}
                  </span>
                ))}
                {proj.tech.length > 4 && (
                  <span className="tech-badge" style={{ color: 'var(--text-dim)' }}>
                    +{proj.tech.length - 4} more
                  </span>
                )}
              </div>

              <div className="project-footer">
                <button
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  onClick={() => setSelectedProject(proj)}
                >
                  View Details & Architecture <Sparkles size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
