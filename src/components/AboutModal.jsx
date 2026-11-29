import React from 'react';
import { FiCode } from 'react-icons/fi';

export default function AboutModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="custom-alert-box" onClick={e => e.stopPropagation()}>
        <FiCode size={48} color="#58A6FF" style={{ marginBottom: 16 }} />
        <h3>CodeX Premium Editor</h3>
        <p style={{ marginBottom: 24 }}>Version 1.2.0<br />A powerful offline PWA code editor.</p>
        <button className="alert-btn confirm" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}