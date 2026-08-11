import React, { useState } from 'react';
import { Trophy, Award, ExternalLink, X, BookmarkCheck, CheckCircle2, Building2, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CertificationsSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);

  const categories = [
    { id: 'all', label: 'All Official Scanned Credentials (16)' },
    { id: 'industry_course', label: 'Corporate & Technical Certifications (11)' },
    { id: 'hackathons', label: 'National Level Hackathons (5)' }
  ];

  // 16 Completely Unique Credentials with Verified Scanned Certificate Images
  const uniqueCredentials = [
    // 1. IBM SkillsBuild GenAI
    {
      id: 'cert-ibm',
      title: 'Getting Started with Generative AI',
      organization: 'IBM SkillsBuild',
      type: 'industry_course',
      badgeLabel: 'IBM Credential',
      date: 'July 17, 2026',
      image: '/images/cert_ibm_genai.png',
      credentialId: 'Credly Verify: https://www.credly.com/go/Updjy10o',
      skillsCovered: ['Generative Models', 'Foundation Models', 'AI Ethics', 'Prompt Engineering'],
      description: 'Official IBM SkillsBuild Credly Badge Certificate verifying fundamental mastery of generative artificial intelligence models, foundational architectures, and ethical AI implementation.'
    },
    // 2. GeeksforGeeks Agentic AI
    {
      id: 'cert-gfg',
      title: 'Agentic AI - Skill Up',
      organization: 'GeeksforGeeks (Signed by CEO Sandeep Jain)',
      type: 'industry_course',
      badgeLabel: 'GeeksforGeeks SkillUp',
      date: '2025',
      image: '/images/cert_gfg_agentic.jpg',
      credentialId: 'GFG-NATION-SKILLUP-COMPLETED',
      skillsCovered: ['Agentic AI', 'Autonomous AI Agents', 'LLM Workflows', 'GeeksforGeeks Mastery'],
      description: 'Official Certificate awarded by GeeksforGeeks in recognition of dedication, consistency, and successful completion of the Agentic AI - Skill Up course.'
    },
    // 3. NPTEL IIT Kharagpur DBMS
    {
      id: 'cert-nptel-kharagpur',
      title: 'NPTEL Online Certification: Database Management System',
      organization: 'Indian Institute of Technology (IIT) Kharagpur & MoE',
      type: 'industry_course',
      badgeLabel: 'IIT Kharagpur NPTEL',
      date: 'Jul–Sep 2025',
      image: '/images/cert_nptel_dbms.jpg',
      credentialId: 'Roll No: NPTEL25CS145S533400219',
      skillsCovered: ['Relational Database Theory', 'SQL Optimization', 'ACID Transactions', 'Proctored Exam 52% Score'],
      description: 'Official NPTEL Online Certification funded by Ministry of Education, Govt. of India, awarded by IIT Kharagpur for completing the 8-week Database Management System course.'
    },
    // 4. NPTEL IIT Kanpur DSA
    {
      id: 'cert-nptel-kanpur',
      title: 'NPTEL Online Certification: Data Structures and Algorithms Design',
      organization: 'Indian Institute of Technology (IIT) Kanpur & MoE',
      type: 'industry_course',
      badgeLabel: 'IIT Kanpur NPTEL',
      date: 'Jul–Oct 2025',
      image: '/images/cert_nptel_dsa.jpg',
      credentialId: 'Roll No: NPTEL25CS81S454100147',
      skillsCovered: ['Data Structures Design', 'Algorithmic Optimization', 'Dynamic Programming', 'Proctored Exam 49% Score'],
      description: 'Official NPTEL Online Certification funded by Ministry of Education, Govt. of India, awarded by IIT Kanpur for completing the 12-week Data Structures and Algorithms Design course.'
    },
    // 5. Deloitte
    {
      id: 'cert-deloitte',
      title: "Data Analytics Job Simulation Certificate of Completion",
      organization: "Deloitte (Issued via Forage)",
      date: "July 22, 2026",
      type: 'industry_course',
      badgeLabel: 'Deloitte Corporate Credential',
      image: '/images/cert_deloitte_data_analytics.png',
      credentialId: 'yH2328xMHjAbAY8a4 | User: ssA7z9kPR45jmoE4v',
      skillsCovered: ['Data Analysis', 'Forensic Technology', 'Business Analytics', 'Data Visualization'],
      description: "Official Certificate of Completion awarded by Deloitte for completing practical task simulations in Data Analysis and Forensic Technology."
    },
    // 6. EdiGlobe AI Internship
    {
      id: 'cert-ediglobe',
      title: 'AI Internship Completion Certificate',
      organization: 'EdiGlobe & Zhagaram Technologies',
      type: 'industry_course',
      badgeLabel: 'AI Internship Credential',
      date: 'Jan 16, 2025',
      image: '/images/cert_ediglobe_internship.png',
      credentialId: 'Unique ID: EGN402',
      skillsCovered: ['Artificial Intelligence', 'Data Preprocessing', 'Feature Engineering', 'Predictive Analysis'],
      description: 'Official Certificate of Internship Completion from EdiGlobe for successfully completing an artificial intelligence internship (01-10-2024 to 30-11-2024).'
    },
    // 7. NPTEL+ Workshop
    {
      id: 'cert-nptel-workshop',
      title: 'NPTEL+ Workshop: Forecasting using Machine Learning Tools',
      organization: 'IIT Madras & NPTEL+ (Dr. N. Gautam, Syracuse University)',
      type: 'industry_course',
      badgeLabel: 'IIT Madras NPTEL+ Workshop',
      date: 'June 7, 2025',
      image: '/images/cert_nptel_workshop.png',
      credentialId: 'NPTEL+ IIT Madras Verified',
      skillsCovered: ['Machine Learning Tools', 'Time Series Forecasting', 'Predictive Modeling', 'IIT Analytics'],
      description: 'Official NPTEL+ Workshop Certificate awarded by IIT Madras for participating in the online workshop on Forecasting using Machine Learning Tools instructed by Dr. N. Gautam.'
    },
    // 8. Udemy Complete C & C++
    {
      id: 'cert-udemy-cpp',
      title: 'The Complete C & C++ Programming Course - Mastering C & C++',
      organization: 'Udemy (Sara Academy)',
      type: 'industry_course',
      badgeLabel: 'Udemy Certified',
      date: 'Jan 25, 2025',
      image: '/images/cert_udemy_cpp.png',
      credentialId: 'UC-e2cfbf70-effa-46ff-b186-9aeca56e38a0',
      skillsCovered: ['C Programming', 'C++ Mastery', 'Pointers & Memory Management', 'Object-Oriented Design'],
      description: 'Official Certificate of Completion from Udemy for mastering C and C++ programming fundamentals, memory allocation, and object-oriented architecture.'
    },
    // 9. LetsUpgrade HTML & CSS Bootcamp
    {
      id: 'cert-letsupgrade',
      title: 'HTML & CSS Bootcamp Certificate',
      organization: 'LetsUpgrade (In collaboration with NSDC, ITM Edutech, GDG MAD)',
      type: 'industry_course',
      badgeLabel: 'NSDC & LetsUpgrade',
      date: 'May 7, 2025',
      image: '/images/cert_letsupgrade.png',
      credentialId: 'No: LUEHTMLMAY125381',
      skillsCovered: ['Responsive Design', 'HTML5 Markup', 'CSS3 Layouts', 'Frontend Foundations'],
      description: 'Official Certificate of Completion awarded by LetsUpgrade in collaboration with National Skill Development Corporation (NSDC) and GDG MAD for completing the HTML & CSS Bootcamp.'
    },
    // 10. AIT Intelligent Agents Add-On Course
    {
      id: 'cert-ait-agent',
      title: "Design and Development of Intelligent Agent Systems",
      organization: "Dept of CS&E, Adichunchanagiri Institute of Technology (AIT)",
      date: "March 14, 2026",
      type: 'industry_course',
      badgeLabel: 'AIT Academic Add-On',
      image: '/images/cert_ait_intelligent_agents.png',
      credentialId: 'USN: 4AI23CS055',
      skillsCovered: ['Intelligent Agent Architecture', 'Kaushalya Tech Training', 'AI Systems Design', 'Rule Engines'],
      description: "Certificate of Appreciation from AIT Dept of Computer Science & Engineering in association with Kaushalya Technical Training Services for completing the Add-On Course on Intelligent Agent Systems."
    },
    // 11. Pantech Full Stack Internship
    {
      id: 'cert-pantech',
      title: 'Internship on Full Stack Web Development (30 Days)',
      organization: 'Pantech Solutions (Pantech Prolabs India Pvt Ltd)',
      type: 'industry_course',
      badgeLabel: 'Pantech Internship Credential',
      date: 'Jan 18, 2026',
      image: '/images/cert_pantech_internship_2026.jpg',
      credentialId: 'CIN NO: 702613',
      skillsCovered: ['Full Stack Development', 'ReactJS', 'NodeJS & Express', 'Database Architecture', '30-Day Internship'],
      description: 'Official Certificate of Internship awarded by Pantech Prolabs India Pvt Ltd / Pantech Solutions upon successful completion of the 30-Day Internship on Full Stack Web Development.'
    },

    // 12. EPOCH '26 Hackathon
    {
      id: 'hack-epoch',
      title: "EPOCH '26 – Grand National Hackathon",
      organization: "Vemana Institute of Technology, Bengaluru",
      date: "May 1–2, 2026",
      type: 'hackathons',
      badgeLabel: 'National 24H Hackathon',
      image: '/images/hackathon_cert_1.jpg',
      credentialId: 'VTU-AICTE-NBA Accredited',
      skillsCovered: ['24-Hour Hackathon', 'Problem Solving', 'IEEE SBC', 'Software Innovation'],
      description: "Official Certificate of Participation in EPOCH '26 24-hour national hackathon held at Vemana IT, Bengaluru."
    },
    // 13. AVINYA 2.0 Hackathon
    {
      id: 'hack-avinya',
      title: "AVINYA 2.0 – 24-Hour National Level Hackathon",
      organization: "SJC Institute of Technology, Chikkaballapur",
      date: "May 14–15, 2026",
      type: 'hackathons',
      badgeLabel: 'National 24H Hackathon',
      image: '/images/cert_avinya.png',
      credentialId: 'NAAC A+ | VTU Autonomous',
      skillsCovered: ['Rapid Application Development', 'Teamwork', 'Innovation', 'CSE Prototyping'],
      description: "Official Certificate of Participation in AVINYA 2.0 24-hour National Level Hackathon organized by SJC IT."
    },
    // 14. HACKABHIGNA AIT Google Gemini
    {
      id: 'hack-hackabhigna',
      title: "HACKABHIGNA – Fullstack Marketing Analytics & Agentic Flow Platforms",
      organization: "Adichunchanagiri Institute of Technology (AIT) & Google Student Ambassadors",
      date: "October 29–30, 2025",
      type: 'hackathons',
      badgeLabel: 'AIT & Google Ambassador',
      image: '/images/hackathon_cert_4.jpg',
      credentialId: 'Google Gemini & Streamz AI Partnered',
      skillsCovered: ['Agentic Flow Platforms', 'Google Gemini AI', 'Marketing Analytics', 'Fullstack Systems'],
      description: "Official Certificate of Participation in 24-Hours National Level Hackathon HACKABHIGNA organized by Dept of CS&E at AIT with Google Student Ambassadors."
    },
    // 15. HacXerve Hackathon
    {
      id: 'hack-hacxerve',
      title: "HacXerve 2025 – National Level Hackathon",
      organization: "Vidyavardhaka College of Engineering & Unstop",
      date: "2025",
      type: 'hackathons',
      badgeLabel: 'Unstop National Hackathon',
      image: '/images/hackathon_cert_3.jpg',
      credentialId: 'Unstop National Credential',
      skillsCovered: ['Unstop Hackathon Platform', 'VVCE Engineering', 'Software Design'],
      description: "Official Certificate of Participation issued via Unstop for HacXerve 2025 National Level Hackathon."
    },
    // 16. Ideathon BIT Samsung
    {
      id: 'hack-ideathon',
      title: "Ideathon 2025 – National Level Idea Pitching Contest",
      organization: "Bangalore Institute of Technology (BIT)",
      date: "September 29, 2025",
      type: 'hackathons',
      badgeLabel: 'Samsung Partnered Contest',
      image: '/images/hackathon_cert_6.jpg',
      credentialId: 'Robo Cell & Samsung Partnered',
      skillsCovered: ['Robotics & AI', 'Samsung Partnered Contest', 'Idea Pitching', 'Agastya Foundation'],
      description: "Official Certificate of Participation in Ideathon 2025 organized by Robo Cell and Dept of Robotics & AI at BIT with Samsung."
    }
  ];

  const filteredCerts = activeCategory === 'all'
    ? uniqueCredentials
    : uniqueCredentials.filter(c => c.type === activeCategory);

  const triggerConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="certifications" className="section-padding container">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <ShieldCheck size={28} color="#00f2fe" />
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Official <span className="gradient-text">Certifications</span> & Hackathons
          </h2>
        </div>
        <p className="section-subtitle">
          Verified scanned credentials from IBM SkillsBuild, GeeksforGeeks, IIT Kharagpur NPTEL, IIT Kanpur NPTEL, Deloitte, EdiGlobe, IIT Madras NPTEL+, Udemy, LetsUpgrade (NSDC), AIT Dept of CS&E, and National Level Hackathons.
        </p>

        {/* Filter Category Bar */}
        <div className="skills-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.id);
                triggerConfetti();
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Official Certificate Cards Grid */}
        <div className="projects-grid">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="glass-card project-card"
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedCert(cert)}
            >
              {/* Image Preview Thumbnail */}
              <div style={{ width: '100%', height: '210px', overflow: 'hidden', borderBottom: '1px solid var(--card-border)', background: '#000' }}>
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform var(--transition-normal)' }}
                  className="cert-img-hover"
                />
              </div>

              <div className="project-header" style={{ padding: '1.25rem 1.5rem 0.5rem' }}>
                <span className="project-year">{cert.date}</span>
                <span className="tech-badge" style={{ background: 'rgba(0, 242, 254, 0.12)', color: 'var(--accent-cyan)' }}>
                  {cert.badgeLabel}
                </span>
              </div>

              <div style={{ padding: '0 1.5rem 0.75rem' }}>
                <h3 className="project-title" style={{ fontSize: '1.15rem' }}>{cert.title}</h3>
                <p style={{ fontSize: '0.85rem', color: '#ff66b2', fontWeight: 600 }}>
                  📍 {cert.organization}
                </p>
              </div>

              <div className="project-tech" style={{ padding: '0 1.5rem 1.25rem' }}>
                {cert.skillsCovered.slice(0, 3).map((s) => (
                  <span key={s} className="tech-badge" style={{ fontSize: '0.75rem' }}>
                    {s}
                  </span>
                ))}
              </div>

              <div className="project-footer" style={{ padding: '1rem 1.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Inspect Full Scanned Certificate <ExternalLink size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Viewer Modal */}
        {selectedCert && (
          <div className="modal-overlay" onClick={() => setSelectedCert(null)}>
            <div className="modal-content glass-card" style={{ maxWidth: '850px' }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedCert(null)} aria-label="Close modal">
                <X size={24} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <Award size={24} color="#00f2fe" />
                <span className="project-year">{selectedCert.date}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{selectedCert.credentialId}</span>
              </div>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                {selectedCert.title}
              </h2>

              <p style={{ fontSize: '1rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '1rem' }}>
                Issued by {selectedCert.organization} ({selectedCert.date})
              </p>

              {/* Full Certificate Image */}
              <div style={{ marginBottom: '1.5rem', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--card-border)', background: '#000' }}>
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '520px', objectFit: 'contain', margin: '0 auto' }}
                />
              </div>

              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                {selectedCert.description}
              </p>

              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Key Competencies Covered
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedCert.skillsCovered.map((skill) => (
                    <span key={skill} className="tech-badge" style={{ background: 'rgba(255, 0, 127, 0.15)', color: '#ff66b2' }}>
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
