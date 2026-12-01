import React from 'react';
import { FiMenu, FiSun, FiMoon, FiPlay, FiSave, FiCheck, FiMoreHorizontal, FiSettings, FiCode } from 'react-icons/fi';

export default function TopBar({
  isLight, onToggleSidebar, onToggleTheme, onRun, onSave, justSaved, onActions, onSettings,
}) {
  return (
    <header className="top-bar">
      <div className="top-left">
        <button className="icon-btn" onClick={onToggleSidebar} aria-label="Toggle explorer" title="Explorer (Ctrl+B)">
          <FiMenu size={20} />
        </button>
        <div className="brand">
          <span className="brand-mark"><FiCode size={15} /></span>
          <span className="brand-name">CodeX</span>
        </div>
      </div>
      <div className="top-right">
        <button className="icon-btn" onClick={onToggleTheme} title={isLight ? 'Switch to Midnight' : 'Switch to Daylight'} aria-label="Toggle theme">
          {isLight ? <FiMoon size={18} /> : <FiSun size={18} />}
        </button>
        <button className="icon-btn accent" onClick={onRun} title="Run preview (Ctrl+Enter)" aria-label="Run preview">
          <FiPlay size={18} />
        </button>
        <button className={`icon-btn ${justSaved ? 'success' : ''}`} onClick={onSave} title="Save (Ctrl+S)" aria-label="Save">
          {justSaved ? <FiCheck size={18} /> : <FiSave size={18} />}
        </button>
        <button className="icon-btn" onClick={onActions} title="Actions (Ctrl+Shift+P)" aria-label="Actions">
          <FiMoreHorizontal size={20} />
        </button>
        <button className="icon-btn" onClick={onSettings} title="Settings (Ctrl+,)" aria-label="Settings">
          <FiSettings size={18} />
        </button>
      </div>
    </header>
  );
}