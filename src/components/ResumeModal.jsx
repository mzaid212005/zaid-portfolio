import React from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content glass-card"
        style={{ maxWidth: '900px', width: '95%', height: '88vh', display: 'flex', flexDirection: 'column' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <FileText size={24} color="#00f2fe" />
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700 }}>
                Mohammed Zaid - Official Resume
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Bachelor of Engineering in Computer Science & Engineering | Adichunchanagiri Institute of Technology
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href="/documents/mohammed_zaid_resume.pdf"
              download="Mohammed_Zaid_Resume.pdf"
              className="btn btn-primary"
              style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}
            >
              <Download size={16} /> Download PDF
            </a>
            <button className="modal-close" style={{ position: 'static' }} onClick={onClose}>
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div style={{ flexGrow: 1, width: '100%', height: '100%', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
          <iframe
            src="/documents/mohammed_zaid_resume.pdf#toolbar=0"
            title="Mohammed Zaid Resume PDF"
            width="100%"
            height="100%"
            style={{ border: 'none' }}
          />
        </div>
      </div>
    </div>
  );
}
