import React, { useState, useEffect } from 'react';
import { FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const ICONS = {
  success: <FiCheckCircle size={22} />,
  danger: <FiAlertCircle size={22} />,
  info: <FiInfo size={22} />,
};

export default function CustomAlert({ config, onClose }) {
  const [value, setValue] = useState(config.defaultValue || '');

  useEffect(() => { setValue(config.defaultValue || ''); }, [config.visible, config.defaultValue]);

  useEffect(() => {
    if (!config.visible) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [config.visible, onClose]);

  if (!config.visible) return null;

  const confirm = () => {
    const cb = config.onConfirm;
    // Close first, then run the callback, so an alert it opens stays visible.
    onClose();
    if (cb) cb(value);
  };

  return (
    <div className="modal-overlay alert-overlay" onClick={onClose}>
      <div className="alert-box" role="alertdialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className={`alert-icon ${config.type}`}>{ICONS[config.type]}</div>
        <h3>{config.title}</h3>
        <p>{config.message}</p>
        {config.isPrompt && (
          <input
            type="text"
            className="text-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
            onKeyDown={(e) => { if (e.key === 'Enter') confirm(); }}
          />
        )}
        <div className="alert-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className={`btn ${config.type === 'danger' ? 'danger-solid' : 'primary'}`} onClick={confirm}>
            {config.type === 'danger' ? 'Delete' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}