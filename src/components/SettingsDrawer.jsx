import { X, RotateCcw } from 'lucide-react';
import './SettingsDrawer.css';

const SettingsDrawer = ({ 
  isOpen, 
  onClose, 
  components, 
  onToggleComponent, 
  onReset 
}) => {
  return (
    <>

      {/* Drawer */}
      <div className={`settings-drawer ${isOpen ? 'open' : ''}`}>
        <div className="settings-header">
          <h2 className="settings-title">Dashboard Settings</h2>
          <button className="close-button" onClick={onClose}>
            <X className="close-icon" />
          </button>
        </div>
        
        <div className="settings-content">
          <h3 className="settings-section-title">Dashboard Components</h3>
          {Object.entries(components).map(([key, component]) => (
            <div key={key} className="component-toggle">
              <span className="component-name">{component.name}</span>
              <button
                onClick={() => onToggleComponent(key)}
                className={`toggle-switch ${component.enabled ? 'enabled' : 'disabled'}`}
                aria-label={`Toggle ${component.name}`}
              >
                <span className="toggle-slider" />
              </button>
            </div>
          ))}
        </div>
        
        <div className="settings-footer">
          <button className="reset-button" onClick={onReset}>
            <RotateCcw className="reset-icon" />
            <span>Reset to Default</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default SettingsDrawer;