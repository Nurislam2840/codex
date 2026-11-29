import React from 'react';
import {
  FiCode, FiMenu, FiSun, FiMoon, FiPlay, FiSave, FiCheck,
  FiMoreVertical, FiMinus, FiPlusCircle,
} from 'react-icons/fi';

export default function TopBar({
  isLight, theme, onToggleTheme, sidebarOpen, onToggleSidebar,
  onPreview, onSave, justSaved, onSettings, fontSize, setFontSize,
  FONT_MIN, FONT_MAX,
}) {
  return (
    <header className="top-bar">
      <div className="logo">
        <button className="icon-btn" onClick={onToggleSidebar} aria-label="Menu">
          <FiMenu size={22} />
        </button>
        <div className="logo-brand">
          <FiCode size={20} className="logo-icon" />
          <span>CodeX</span>
        </div>
      </div>
      <div className="actions">
        <button className="icon-btn" onClick={() => setFontSize(s => Math.max(FONT_MIN, s - 1))} title="Decrease Font"><FiMinus size={18} /></button>
        <button className="icon-btn" onClick={() => setFontSize(s => Math.min(FONT_MAX, s + 1))} title="Increase Font"><FiPlusCircle size={18} /></button>
        <button className="icon-btn" onClick={onToggleTheme} title="Toggle Theme">
          {isLight ? <FiMoon size={20} /> : <FiSun size={20} />}
        </button>
        <button className="icon-btn" onClick={onPreview} title="Preview"><FiPlay size={20} /></button>
        <button className={`icon-btn ${justSaved ? 'saved' : ''}`} onClick={onSave} title="Save">
          {justSaved ? <FiCheck size={20} /> : <FiSave size={20} />}
        </button>
        <button className="icon-btn" onClick={onSettings} title="Menu"><FiMoreVertical size={22} /></button>
      </div>
    </header>
  );
}