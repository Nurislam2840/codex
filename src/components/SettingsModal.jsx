import React from 'react';
import { FiX, FiCommand, FiInfo, FiMaximize2 } from 'react-icons/fi';
import { THEME_OPTIONS } from '../utils/themes';

export default function SettingsModal({
  onClose, theme, setTheme, fontSize, setFontSize,
  onOpenPalette, onOpenShortcuts, onZen, onAbout,
  FONT_MIN, FONT_MAX,
}) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* e.stopPropagation() নিশ্চিত করে যেন ভেতরে ক্লিক করলে মডাল বন্ধ না হয় */}
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Settings & Menu</h2>
          <button className="icon-btn" onClick={onClose}>
            <FiX size={24} />
          </button>
        </div>
        <div className="modal-body">
          <button className="menu-btn" onClick={() => { if(onOpenPalette) onOpenPalette(); }}>
            <FiCommand /> Command Palette
          </button>
          <button className="menu-btn" onClick={() => { if(onOpenShortcuts) onOpenShortcuts(); }}>
            <FiInfo /> Keyboard Shortcuts
          </button>
          
          <div className="theme-picker">
            <label>Theme</label>
            <div className="theme-grid">
              {THEME_OPTIONS.map(t => (
                <button
                  key={t.id}
                  className={`theme-chip ${theme === t.id ? 'active' : ''}`}
                  onClick={() => { setTheme(t.id); onClose(); }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          
          <button className="menu-btn" onClick={() => { if(onZen) onZen(); onClose(); }}>
            <FiMaximize2 /> Zen Mode
          </button>
          
          <div className="setting-item">
            <label>Font Size: {fontSize}px</label>
            <input
              type="range" min={FONT_MIN} max={FONT_MAX}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
            />
          </div>
          
          <button className="menu-btn" onClick={() => { if(onAbout) onAbout(); onClose(); }}>
            <FiInfo /> About CodeX
          </button>
        </div>
      </div>
    </div>
  );
}