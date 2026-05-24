import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({
  id,
  title,
  icon,
  type,
  inputs = [],
  outputs = [],
  className = '',
  children,
  data,
  style = {},
  badge,
  metadata = []
}) => {
  const displayName = data?.nodeName || data?.inputName || data?.outputName || `${title} Node`;
  const subtitle = title.toUpperCase();

  return (
    <div 
      className={`base-node node-${type} ${className}`}
      style={style}
    >
      {/* Node Main Container */}
      <div className="node-main-container">
        {/* Left: Icon Wrapper */}
        {icon && (
          <div className="node-icon-wrapper">
            <span className="node-icon">{icon}</span>
          </div>
        )}

        {/* Middle: Name and Type */}
        <div className="node-info-wrapper">
          <div className="node-display-name" title={displayName}>{displayName}</div>
          <div className="node-header-row">
            <div className="node-type-label">{subtitle}</div>
            {badge && <span className="node-badge-pill">{badge}</span>}
          </div>
        </div>

        {/* Right: Edit indicator */}
        <div className="node-edit-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </div>
      </div>

      {/* Metadata Section */}
      {metadata && metadata.length > 0 && (
        <div className="node-metadata-container">
          {metadata.map((item, idx) => (
            <div key={idx} className="node-metadata-row">
              <span className="node-metadata-label">{item.label}</span>
              <span className={`node-metadata-value val-${String(item.value).toLowerCase().replace(/[^a-z0-9]/g, '')}`} title={item.value}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* For sticky notes or custom children previews on canvas */}
      {children && (
        <div className="node-canvas-body">
          {children}
        </div>
      )}

      {/* Input handles (left side) */}
      {inputs.map((input, index) => (
        <div key={input.id}>
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            style={
              inputs.length > 1
                ? { top: `${((index + 1) * 100) / (inputs.length + 1)}%` }
                : undefined
            }
            className="handle handle-target"
          />
          {input.label && (
            <span 
              className="handle-label handle-label-left"
              style={
                inputs.length > 1
                  ? { top: `${((index + 1) * 100) / (inputs.length + 1)}%` }
                  : undefined
              }
            >
              {input.label}
            </span>
          )}
        </div>
      ))}

      {/* Output handles (right side) */}
      {outputs.map((output, index) => (
        <div key={output.id}>
          <Handle
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            style={
              outputs.length > 1
                ? { top: `${((index + 1) * 100) / (outputs.length + 1)}%` }
                : undefined
            }
            className="handle handle-source"
          />
          {output.label && (
            <span 
              className="handle-label handle-label-right"
              style={
                outputs.length > 1
                  ? { top: `${((index + 1) * 100) / (outputs.length + 1)}%` }
                  : undefined
              }
            >
              {output.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};
