import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const mergeStrategy = data?.mergeStrategy ?? 'Concatenate';

  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      icon="🔗"
      type="merge"
      badge="JOIN"
      metadata={[{ label: 'Strategy', value: mergeStrategy }]}
      inputs={[
        { id: 'input-1', label: 'Input 1', position: '33%' },
        { id: 'input-2', label: 'Input 2', position: '66%' },
      ]}
      outputs={[{ id: 'output' }]}
    />
  );
};

export const MergeNodeConfig = ({ id, data, updateNodeField }) => {
  const mergeStrategy = data?.mergeStrategy ?? 'Concatenate';
  const separator = data?.separator ?? ',';

  return (
    <>
      <div className="config-group">
        <label className="config-label">Merge Strategy</label>
        <select
          className="config-select"
          value={mergeStrategy}
          onChange={(e) => updateNodeField(id, 'mergeStrategy', e.target.value)}
        >
          <option value="Concatenate">Concatenate</option>
          <option value="JSON Array">JSON Array</option>
          <option value="First Non-Empty">First Non-Empty</option>
        </select>
      </div>
      {mergeStrategy === 'Concatenate' && (
        <div className="config-group">
          <label className="config-label">Separator</label>
          <input
            type="text"
            className="config-input"
            value={separator}
            onChange={(e) => updateNodeField(id, 'separator', e.target.value)}
          />
        </div>
      )}
    </>
  );
};
