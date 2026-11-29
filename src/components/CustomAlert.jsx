import React, { useState, useEffect } from 'react';
import { FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const ICONS = {
  success: <FiCheckCircle size={32} />,
  danger: <FiAlertCircle size={32} />,
  info: <FiInfo size={32} />,
};

export default function CustomAlert({ config, onClose }) {
  const [value, setValue] = useState(config.defaultValue || '');

  useEffect(() => { setValue(config.defaultValue || ''); }, [config.visible, config.defaultValue]);

  if (!config.visible) return null;

  const confirm = () => {
    if (config.onConfirm) config.onConfirm(value);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="custom-alert-box" onClick={e => e.stopPropagation()}>
        <div className={`alert-icon ${config.type}`}>{ICONS[config.type]}</div>
        <h3>{config.title}</h3>
        <p>{config.message}</p>
        {config.isPrompt && (
          <input
            type="text"
            className="alert-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
            onKeyDown={(e) => { if (e.key === 'Enter') confirm(); }}
          />
        )}
        <div className="alert-actions">
          <button className="alert-btn cancel" onClick={onClose}>Cancel</button>
          <button className="alert-btn confirm" onClick={confirm}>Confirm</button>
        </div>
      </div>
    </div>
  );
}