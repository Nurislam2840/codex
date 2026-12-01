import React from 'react';
import { FiCommand, FiShield, FiInfo, FiRotateCcw, FiSun, FiMoon } from 'react-icons/fi';
import Sheet from './Sheet';
import { FONT_MIN, FONT_MAX, FONT_FAMILIES } from '../hooks/useSettings';
import { THEMES } from '../utils/themes';

function Switch({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`switch ${checked ? 'on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="knob" />
    </button>
  );
}

function Row({ title, desc, children }) {
  return (
    <div className="setting-row">
      <div className="setting-text">
        <span className="setting-title">{title}</span>
        {desc && <span className="setting-desc">{desc}</span>}
      </div>
      <div className="setting-control">{children}</div>
    </div>
  );
}

export default function SettingsSheet({
  settings, onChange, onReset, onClose, onShortcuts, onPrivacy, onAbout,
}) {
  return (
    <Sheet title="Settings" subtitle="Appearance, editor and app preferences" onClose={onClose}>
      <section className="settings-group">
        <h3>Appearance</h3>
        <div className="theme-cards">
          {THEMES.map(t => (
            <button
              key={t.id}
              className={`theme-card ${settings.theme === t.id ? 'active' : ''} ${t.light ? 'is-light' : 'is-dark'}`}
              onClick={() => onChange('theme', t.id)}
            >
              <span className="theme-preview" aria-hidden="true"><i /><i /><i /></span>
              <span className="theme-label">
                {t.light ? <FiSun size={14} /> : <FiMoon size={14} />} {t.label}
              </span>
            </button>
          ))}
        </div>
        <p className="hint">
          Each theme has its own syntax palette. Every language also gets distinct keyword,
          function and type colours, so JavaScript, Python, HTML and CSS are easy to tell apart.
        </p>
      </section>

      <section className="settings-group">
        <h3>Editor</h3>
        <Row title="Font size" desc={`${settings.fontSize}px`}>
          <input
            type="range"
            min={FONT_MIN}
            max={FONT_MAX}
            value={settings.fontSize}
            onChange={(e) => onChange('fontSize', Number(e.target.value))}
            aria-label="Font size"
          />
        </Row>
        <Row title="Font family" desc="Monospace font for the editor">
          <select value={settings.fontFamily} onChange={(e) => onChange('fontFamily', e.target.value)} aria-label="Font family">
            {FONT_FAMILIES.map(f => <option key={f.label} value={f.value}>{f.label}</option>)}
          </select>
        </Row>
        <Row title="Tab size" desc="Spaces per indent level">
          <div className="segmented">
            {[2, 4].map(n => (
              <button key={n} className={settings.tabSize === n ? 'active' : ''} onClick={() => onChange('tabSize', n)}>{n}</button>
            ))}
          </div>
        </Row>
        <Row title="Word wrap" desc="Wrap long lines instead of scrolling">
          <Switch label="Word wrap" checked={settings.wordWrap} onChange={(v) => onChange('wordWrap', v)} />
        </Row>
        <Row title="Line numbers">
          <Switch label="Line numbers" checked={settings.lineNumbers} onChange={(v) => onChange('lineNumbers', v)} />
        </Row>
        <Row title="Minimap" desc="Code overview on the right edge">
          <Switch label="Minimap" checked={settings.minimap} onChange={(v) => onChange('minimap', v)} />
        </Row>
        <Row title="Snippet bar" desc="Quick symbols above the keyboard">
          <Switch label="Snippet bar" checked={settings.showSnippets} onChange={(v) => onChange('showSnippets', v)} />
        </Row>
      </section>

      <section className="settings-group">
        <h3>Files and saving</h3>
        <Row title="Auto-save" desc="Keep changes on this device as you type">
          <Switch label="Auto-save" checked={settings.autoSave} onChange={(v) => onChange('autoSave', v)} />
        </Row>
        <Row title="Format on save" desc="Format the file when you save it">
          <Switch label="Format on save" checked={settings.formatOnSave} onChange={(v) => onChange('formatOnSave', v)} />
        </Row>
      </section>

      <section className="settings-group">
        <h3>Support</h3>
        <button className="link-row" onClick={onShortcuts}><FiCommand /> Keyboard shortcuts</button>
        <button className="link-row" onClick={onPrivacy}><FiShield /> Privacy policy</button>
        <button className="link-row" onClick={onAbout}><FiInfo /> About CodeX</button>
        <button className="link-row danger" onClick={onReset}><FiRotateCcw /> Reset settings</button>
      </section>
    </Sheet>
  );
}