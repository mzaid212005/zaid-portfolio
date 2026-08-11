import React, { useState } from 'react';
import { Orbit, Compass, Cpu, Database, Layers, Radio, Sparkles } from 'lucide-react';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: '🛸 Complete Tech Constellation' },
    { id: 'languages', label: '⚡ Core Languages' },
    { id: 'frameworks', label: '🚀 Full-Stack Frameworks' },
    { id: 'databases', label: '🛰️ Databases & Tools' },
    { id: 'core', label: '🧠 CS Orbit Fundamentals' }
  ];

  const skills = [
    // Languages
    { name: 'Python', category: 'languages', level: 'Advanced', icon: '🐍', desc: 'AI, ML Models, GNN & Backend Microservices' },
    { name: 'JavaScript', category: 'languages', level: 'Advanced', icon: '⚡', desc: 'Modern ES6+, Asynchronous Web APIs & React' },
    { name: 'C++', category: 'languages', level: 'Proficient', icon: '⚙️', desc: 'High Performance DSA & Algorithmic Problem Solving' },
    { name: 'C', category: 'languages', level: 'Proficient', icon: '💻', desc: 'Systems Programming & Memory Management' },
    { name: 'HTML5 & CSS3', category: 'languages', level: 'Advanced', icon: '🎨', desc: 'Glassmorphism UI, Responsive Viewports & WebGL Styling' },

    // Frameworks
    { name: 'ReactJS', category: 'frameworks', level: 'Advanced', icon: '⚛️', desc: 'Single Page Apps, Hooks & State Management' },
    { name: 'NodeJS', category: 'frameworks', level: 'Advanced', icon: '🟩', desc: 'Event-driven Asynchronous Backend Microservices' },
    { name: 'Django', category: 'frameworks', level: 'Intermediate', icon: '🎯', desc: 'Full-Stack Python Web Development & ORM' },
    { name: 'Flask', category: 'frameworks', level: 'Advanced', icon: '🌶️', desc: 'Lightweight AI Dashboard APIs & GNN Visualizations' },
    { name: 'ExpressJS', category: 'frameworks', level: 'Advanced', icon: '🚂', desc: 'HTTP Route Handling & Restful Middleware' },

    // Databases & Tools
    { name: 'MongoDB', category: 'databases', level: 'Advanced', icon: '🍃', desc: 'NoSQL Document Schemas & Aggregation Pipelines' },
    { name: 'MySQL', category: 'databases', level: 'Proficient', icon: '🐬', desc: 'Relational Queries, Joins, Indexes & Normalization' },
    { name: 'Git & GitHub', category: 'databases', level: 'Advanced', icon: '🐙', desc: 'Distributed Version Control & Repository Mgmt' },
    { name: 'VS Code', category: 'databases', level: 'Expert', icon: '📝', desc: 'Primary IDE & Development Tooling' },

    // Core CS
    { name: 'Data Structures & Algorithms', category: 'core', level: 'Advanced', icon: '🧠', desc: 'Graphs, Trees, Sorting, Traversal & Optimization' },
    { name: 'Operating Systems', category: 'core', level: 'Proficient', icon: '💻', desc: 'Process Control, Concurrency, Memory & Threads' },
    { name: 'Object-Oriented Programming', category: 'core', level: 'Advanced', icon: '🧱', desc: 'Encapsulation, Inheritance, Polymorphism & Abstraction' },
    { name: 'Database Management Systems', category: 'core', level: 'Advanced', icon: '🗄️', desc: 'ACID Transactions, Relational Algebra & ER Models' }
  ];

  const filteredSkills = activeTab === 'all'
    ? skills
    : skills.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="section-padding container">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <Orbit size={28} color="#00f2fe" />
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Cosmic Tech <span className="gradient-text">Constellation</span>
          </h2>
        </div>
        <p className="section-subtitle">
          Interstellar technical capabilities spanning machine learning models, graph neural networks, full-stack architectures, and core computer science fundamentals.
        </p>

        {/* Tab Orbit Filters */}
        <div className="skills-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Orbit Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <div key={skill.name} className="glass-card skill-card">
              <div className="skill-icon">
                {skill.icon}
              </div>
              <div className="skill-info">
                <h4>{skill.name}</h4>
                <p>{skill.desc}</p>
                <div style={{ marginTop: '0.4rem' }}>
                  <span className="tech-badge" style={{ fontSize: '0.75rem', padding: '0.15rem 0.55rem', borderColor: 'var(--accent-cyan)' }}>
                    {skill.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
