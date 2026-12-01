import React from 'react';
import { FiX, FiTerminal, FiSmartphone, FiTablet, FiMonitor, FiRefreshCw } from 'react-icons/fi';
import ConsolePanel from './ConsolePanel';

const WIDTHS = { mobile: '390px', tablet: '820px', desktop: '100%' };
const ICONS = { mobile: FiSmartphone, tablet: FiTablet, desktop: FiMonitor };

export default function LivePreview({
  html, device, setDevice, onClose, onRerun,
  showConsole, setShowConsole, logs, filter, setFilter, clearLogs,
}) {
  return (
    <div className="preview-panel">
      <div className="preview-head">
        <div className="device-toggle">
          {Object.keys(WIDTHS).map(d => {
            const Icon = ICONS[d];
            return (
              <button key={d} className={device === d ? 'active' : ''} onClick={() => setDevice(d)} title={d} aria-label={d}>
                <Icon size={15} />
              </button>
            );
          })}
        </div>
        <span className="preview-title">Preview</span>
        <div className="preview-actions">
          <button className="icon-btn" onClick={onRerun} title="Reload" aria-label="Reload preview"><FiRefreshCw size={16} /></button>
          <button className={`icon-btn ${showConsole ? 'active' : ''}`} onClick={() => setShowConsole(v => !v)} title="Console" aria-label="Toggle console">
            <FiTerminal size={16} />
          </button>
          <button className="icon-btn" onClick={onClose} title="Close preview" aria-label="Close preview"><FiX size={18} /></button>
        </div>
      </div>
      <div className="preview-stage">
        <iframe
          title="preview"
          srcDoc={html}
          className="preview-iframe"
          style={{ width: WIDTHS[device], maxWidth: '100%' }}
          sandbox="allow-scripts allow-modals allow-forms"
        />
      </div>
      {showConsole && (
        <ConsolePanel logs={logs} filter={filter} setFilter={setFilter} onClear={clearLogs} />
      )}
    </div>
  );
}