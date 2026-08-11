import React from 'react';
import { GraduationCap, MapPin, Languages, CheckCircle2, Award, Building2, BookOpen } from 'lucide-react';

export default function AboutSection() {
  const softSkills = [
    'Problem Solving',
    'Communication',
    'Teamwork & Collaboration',
    'Leadership',
    'Adaptability',
    'Analytical Thinking',
    'Time Management',
    'Critical Thinking'
  ];

  const languagesSpoken = [
    { name: 'English', level: 'Professional' },
    { name: 'Hindi', level: 'Native / Fluent' },
    { name: 'Kannada', level: 'Conversational' },
    { name: 'Urdu', level: 'Native / Fluent' }
  ];

  const coursework = [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Object-Oriented Programming',
    'Database Management Systems'
  ];

  return (
    <section id="about" className="section-padding container">
      <div>
        <h2 className="section-title">
          About <span className="gradient-text">Me</span> & Academic Foundation
        </h2>
        <p className="section-subtitle">
          Driven Computer Science & Engineering student at Adichunchanagiri Institute of Technology with a focus on artificial intelligence, graph neural networks, and scalable web engineering.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          {/* Full Body Photo Showcase */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="photo-card-frame" style={{ maxWidth: '320px' }}>
              <img
                src="/images/zaid-fullbody.jpg"
                alt="Mohammed Zaid Full Body"
                className="photo-img"
              />
              <div className="floating-badge badge-bottom-right" style={{ right: '-10px', bottom: '10px' }}>
                <Building2 size={18} color="#00f5a0" />
                <span>BE CSE @ AIT (2023 - 2027)</span>
              </div>
            </div>
          </div>

          {/* Education & Bio Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--accent-cyan)' }}>
                Career Objective
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
                A highly motivated Computer Science and Engineering student seeking an entry-level software development position to apply my technical skills in programming, full-stack development, artificial intelligence, and database management while contributing to organizational success and continuous innovation.
              </p>
            </div>

            {/* Institution & Education Card */}
            <div className="glass-card" style={{ padding: '2rem', borderLeft: '4px solid var(--accent-cyan)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                <div className="skill-icon" style={{ width: '52px', height: '52px', background: 'rgba(0, 242, 254, 0.15)', color: 'var(--accent-cyan)' }}>
                  <GraduationCap size={28} />
                </div>
                <div>
                  <span className="tech-badge" style={{ background: 'rgba(0, 242, 254, 0.1)', color: 'var(--accent-cyan)', marginBottom: '0.4rem', display: 'inline-block' }}>
                    Premier Technical Institution
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 800 }}>
                    Adichunchanagiri Institute of Technology
                  </h4>
                  <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.05rem', marginTop: '0.2rem' }}>
                    Bachelor of Engineering - Computer Science and Engineering
                  </p>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                    Duration: 2023 – 2027 | Department of CSE
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Academic Standing</span>
                <span style={{ fontWeight: 800, color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '1.1rem' }}>CGPA: 7.2</span>
              </div>

              {/* Core Coursework */}
              <div>
                <h5 style={{ fontSize: '0.85rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '1px' }}>
                  Core Computer Science Coursework
                </h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {coursework.map((c) => (
                    <span key={c} className="tech-badge">
                      <BookOpen size={12} style={{ display: 'inline', marginRight: '4px' }} /> {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Soft Skills & Spoken Languages */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--accent-cyan)' }}>
                Soft Skills & Multilingual Abilities
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}>
                {softSkills.map((skill) => (
                  <span key={skill} className="tech-badge" style={{ background: 'rgba(127, 0, 255, 0.15)', color: '#c084fc' }}>
                    ✓ {skill}
                  </span>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                {languagesSpoken.map((lang) => (
                  <div key={lang.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                    <Languages size={16} color="#00f2fe" />
                    <span style={{ fontWeight: 600 }}>{lang.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>({lang.level})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
