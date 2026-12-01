import React from 'react';
import { FiCode, FiWifiOff, FiZap, FiLock, FiLayers } from 'react-icons/fi';
import Sheet from './Sheet';
import { APP_INFO } from '../utils/appInfo';

const FEATURES = [
  { icon: <FiCode />, title: 'Multi-language editor', text: 'Syntax highlighting with distinct colours for each language.' },
  { icon: <FiLayers />, title: 'Tabs and explorer', text: 'Work on several files at once, with rename, duplicate and reorder.' },
  { icon: <FiZap />, title: 'Live preview', text: 'Run HTML, CSS and JavaScript instantly with a built-in console.' },
  { icon: <FiWifiOff />, title: 'Works offline', text: 'Install it as an app and keep coding without a connection.' },
  { icon: <FiLock />, title: 'Private by design', text: 'Your code stays on your device unless you export or share it.' },
];

export default function AboutSheet({ onClose }) {
  return (
    <Sheet title="About CodeX" onClose={onClose}>
      <div className="about-hero">
        <div className="about-mark"><FiCode size={26} /></div>
        <h3>{APP_INFO.name} Premium Code Editor</h3>
        <span className="version-pill">Version {APP_INFO.version}</span>
        <p>A fast, focused code editor for web and everyday programming, built to run in the browser and install as an app.</p>
      </div>

      <section className="settings-group">
        <h3>What you get</h3>
        <ul className="feature-list">
          {FEATURES.map(f => (
            <li key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <span>
                <strong>{f.title}</strong>
                <span className="feature-text">{f.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="settings-group about-meta">
        <div className="meta-row"><span>Developer</span><strong>{APP_INFO.developer}</strong></div>
        <div className="meta-row"><span>Contact</span><a href={`mailto:${APP_INFO.email}`}>{APP_INFO.email}</a></div>
        <div className="meta-row"><span>Version</span><strong>{APP_INFO.version}</strong></div>
      </section>
    </Sheet>
  );
}