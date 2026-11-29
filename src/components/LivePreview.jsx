import React from 'react';
import { FiX, FiTerminal, FiSmartphone, FiTablet, FiMonitor } from 'react-icons/fi';
import ConsolePanel from './ConsolePanel';

const WIDTHS = { mobile: '375px', tablet: '768px', desktop: '100%' };

export default function LivePreview({
  html, device, setDevice, onClose,
  showConsole, setShowConsole,
  logs, filter, setFilter, clearLogs,
}) {
  return (
    <div className="preview-panel">
      <div className="preview-header">
        <span>Live Preview</span>
        <div className="preview-controls">
          <div className="device-toggle">
            <button className={device === 'mobile' ? 'active' : ''} onClick={() => setDevice('mobile')}><FiSmartphone size={16} /></button>
            <button className={device === 'tablet' ? 'active' : ''} onClick={() => setDevice('tablet')}><FiTablet size={16} /></button>
            <button className={device === 'desktop' ? 'active' : ''} onClick={() => setDevice('desktop')}><FiMonitor size={16} /></button>
          </div>
          <button className="icon-btn" onClick={() => setShowConsole(v => !v)}><FiTerminal size={18} /></button>
          <button className="icon-btn" onClick={onClose}><FiX size={20} /></button>
        </div>
      </div>
      <div className="preview-body">
        <iframe
          title="preview"
          srcDoc={html}
          className="preview-iframe"
          style={{ width: WIDTHS[device], maxWidth: '100%' }}
          sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
        />
      </div>
      {showConsole && (
        <ConsolePanel logs={logs} filter={filter} setFilter={setFilter} onClear={clearLogs} />
      )}
    </div>
  );
}