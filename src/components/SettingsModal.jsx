import React from 'react';
import { 
  FiX, FiCommand, FiInfo, FiMaximize2, FiFolder, FiEdit3, 
  FiSearch, FiSettings, FiType, FiSave, FiCode, FiTerminal
} from 'react-icons/fi';
import { THEME_OPTIONS } from '../utils/themes';

export default function SettingsModal({
  onClose, theme, setTheme, fontSize, setFontSize,
  onOpenPalette, onOpenShortcuts, onZen, onAbout,
  FONT_MIN, FONT_MAX,
  onFind, onToggleAutoSave, autoSave,
  fontFamily, setFontFamily, onRunCode, language
}) {
  return (
    <div className="modal-overlay" onPointerDown={onClose}>
      <div className="modal-content" onPointerDown={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Menu & Settings</h2>
          <button className="icon-btn" onPointerDown={onClose}>
            <FiX size={24} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* ভাগ ১: ফাইল ও এডিটর অ্যাকশন */}
          <div className="menu-section">
            <h3 className="section-title"><FiFolder /> File & Editor</h3>
            <button className="menu-btn" onPointerDown={onOpenPalette}><FiCommand /> Command Palette</button>
            
            <button className="menu-btn" onPointerDown={() => { onFind(); onClose(); }}>
              <FiSearch /> Find & Replace (Ctrl+F)
            </button>
            
            {/* রান কোড বাটন */}
            {['javascript', 'html', 'css'].includes(language) && (
              <button className="menu-btn" onPointerDown={() => { onRunCode(); onClose(); }}>
                <FiTerminal /> Run Code
              </button>
            )}

            <div className="setting-row">
              <span><FiSave /> Auto-Save</span>
              <button className={`toggle-btn ${autoSave ? 'active' : ''}`} onClick={onToggleAutoSave}>
                {autoSave ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* ভাগ ২: এডিটর অ্যাপিয়ারেন্স */}
          <div className="menu-section">
            <h3 className="section-title"><FiSettings /> Editor Settings</h3>
            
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

            <div className="setting-item">
              <label>Font Size: {fontSize}px</label>
              <input
                type="range" min={FONT_MIN} max={FONT_MAX}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
              />
            </div>

            <div className="font-picker" style={{ marginTop: '12px' }}>
              <label><FiType /> Font Family</label>
              <select 
                value={fontFamily} 
                onChange={(e) => setFontFamily(e.target.value)}
                className="alert-input"
                style={{ marginBottom: 0 }}
              >
                <option value="'JetBrains Mono', monospace">JetBrains Mono</option>
                <option value="'Fira Code', monospace">Fira Code</option>
                <option value="'Cascadia Code', monospace">Cascadia Code</option>
                <option value="Consolas, monospace">Consolas</option>
              </select>
            </div>
          </div>

          {/* ভাগ ৩: অন্যান্য */}
          <div className="menu-section">
            <button className="menu-btn" onPointerDown={() => { onZen(); onClose(); }}><FiMaximize2 /> Zen Mode</button>
            <button className="menu-btn" onPointerDown={() => { onOpenShortcuts(); onClose(); }}><FiInfo /> Keyboard Shortcuts</button>
            <button className="menu-btn" onPointerDown={() => { onAbout(); onClose(); }}><FiInfo /> About CodeX</button>
          </div>

        </div>
      </div>
    </div>
  );
}