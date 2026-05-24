import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const note = data?.note ?? 'Enter note here...';
  const color = data?.color ?? 'var(--color-note)';

  return (
    <BaseNode
      id={id}
      data={data}
      title="Note"
      icon="📝"
      type="note"
      inputs={[]}
      outputs={[]}
      style={{ borderColor: color }}
    >
      <div 
        className="note-canvas-preview"
        style={{
          color: 'var(--color-ink)',
          fontSize: 'var(--text-sm)',
          fontFamily: 'var(--font-body)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          opacity: 0.85,
          paddingTop: 'var(--space-sm)'
        }}
      >
        {note}
      </div>
    </BaseNode>
  );
};

export const NoteNodeConfig = ({ id, data, updateNodeField }) => {
  const note = data?.note ?? 'Enter note here...';
  const color = data?.color ?? 'var(--color-note)';

  const colorOptions = [
    { label: 'Yellow', value: 'var(--color-note)' },
    { label: 'Green', value: 'var(--color-merge)' },
    { label: 'Pink', value: 'var(--color-transform)' },
    { label: 'Orange', value: 'var(--color-condition)' }
  ];

  return (
    <>
      <div className="config-group">
        <label className="config-label">Sticky Note Color</label>
        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
          {colorOptions.map((opt) => (
            <div
              key={opt.value}
              onClick={() => updateNodeField(id, 'color', opt.value)}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: opt.value,
                cursor: 'pointer',
                border: color === opt.value ? '2px solid var(--color-ink)' : '1px solid var(--color-rule-2)',
                boxShadow: color === opt.value ? 'var(--shadow-glow)' : 'none',
                transition: 'transform 0.15s ease'
              }}
              title={opt.label}
              onMouseEnter={(e) => { e.target.style.transform = 'scale(1.15)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}
            />
          ))}
        </div>
      </div>
      <div className="config-group">
        <label className="config-label">Note Content</label>
        <textarea
          className="config-textarea"
          value={note}
          onChange={(e) => updateNodeField(id, 'note', e.target.value)}
          rows={5}
          placeholder="Enter note here..."
        />
      </div>
    </>
  );
};
