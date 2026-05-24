import { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { InputNodeConfig } from './inputNode';
import { OutputNodeConfig } from './outputNode';
import { LLMNodeConfig } from './llmNode';
import { TextNodeConfig } from './textNode';
import { ApiNodeConfig } from './apiNode';
import { ConditionNodeConfig } from './conditionNode';
import { TransformNodeConfig } from './transformNode';
import { MergeNodeConfig } from './mergeNode';
import { NoteNodeConfig } from './noteNode';
import './NodeConfigModal.css';

const configComponents = {
  customInput: InputNodeConfig,
  customOutput: OutputNodeConfig,
  llm: LLMNodeConfig,
  text: TextNodeConfig,
  api: ApiNodeConfig,
  condition: ConditionNodeConfig,
  transform: TransformNodeConfig,
  merge: MergeNodeConfig,
  note: NoteNodeConfig,
};

const nodeDisplayNames = {
  customInput: 'Input',
  customOutput: 'Output',
  llm: 'LLM Node',
  text: 'Text Template',
  api: 'API Request',
  condition: 'Condition Branch',
  transform: 'Data Transform',
  merge: 'Data Merge',
  note: 'Sticky Note',
};

const nodeIcons = {
  customInput: '📥',
  customOutput: '📤',
  llm: '🧠',
  text: '📝',
  api: '🌐',
  condition: '🔀',
  transform: '⚡',
  merge: '🔗',
  note: '📝',
};

export const NodeConfigModal = () => {
  const activeNodeId = useStore((state) => state.activeNodeId);
  const nodes = useStore((state) => state.nodes);
  const updateNodeField = useStore((state) => state.updateNodeField);
  const setActiveNodeId = useStore((state) => state.setActiveNodeId);
  
  const node = nodes.find((n) => n.id === activeNodeId);
  const modalRef = useRef(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveNodeId(null);
      }
    };
    if (activeNodeId) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeNodeId, setActiveNodeId]);

  if (!activeNodeId || !node) return null;

  const ConfigComponent = configComponents[node.type];
  const nodeTypeName = nodeDisplayNames[node.type] || 'Node Settings';
  const nodeIcon = nodeIcons[node.type] || '⚙️';
  const defaultLabel = nodeTypeName;
  const currentLabel = node.data?.nodeName || node.data?.inputName || node.data?.outputName || '';

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setActiveNodeId(null);
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className={`modal-container node-type-${node.type}`} ref={modalRef}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-header-title">
            <span className="modal-node-icon">{nodeIcon}</span>
            <div>
              <h3>{nodeTypeName}</h3>
              <span className="modal-node-id">{node.id}</span>
            </div>
          </div>
          <button 
            type="button" 
            className="modal-close-btn" 
            onClick={() => setActiveNodeId(null)}
            title="Close Settings (Esc)"
          >
            &times;
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* General Node Name Input */}
          <div className="config-group">
            <label className="config-label">Display Name</label>
            <input
              type="text"
              className="config-input"
              value={currentLabel}
              placeholder={defaultLabel}
              onChange={(e) => {
                // Update general nodeName as well as type-specific names for backward compatibility
                updateNodeField(node.id, 'nodeName', e.target.value);
                if (node.type === 'customInput') {
                  updateNodeField(node.id, 'inputName', e.target.value);
                } else if (node.type === 'customOutput') {
                  updateNodeField(node.id, 'outputName', e.target.value);
                }
              }}
            />
          </div>

          {/* Separator line */}
          <div className="config-divider" />

          {/* Node-specific configuration fields */}
          {ConfigComponent ? (
            <ConfigComponent 
              id={node.id} 
              data={node.data} 
              updateNodeField={updateNodeField} 
            />
          ) : (
            <p className="no-config-msg">No configuration required for this node type.</p>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <button 
            type="button" 
            className="modal-btn-done" 
            onClick={() => setActiveNodeId(null)}
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
