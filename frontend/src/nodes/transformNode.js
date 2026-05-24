import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const transformType = data?.transformType ?? 'Uppercase';

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      icon="⚡"
      type="transform"
      badge="FUNC"
      metadata={[{ label: 'Operation', value: transformType }]}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
    />
  );
};

export const TransformNodeConfig = ({ id, data, updateNodeField }) => {
  const transformType = data?.transformType ?? 'Uppercase';

  return (
    <div className="config-group">
      <label className="config-label">Transform Operation</label>
      <select
        className="config-select"
        value={transformType}
        onChange={(e) => updateNodeField(id, 'transformType', e.target.value)}
      >
        <option value="Uppercase">Uppercase</option>
        <option value="Lowercase">Lowercase</option>
        <option value="Trim">Trim</option>
        <option value="JSON Parse">JSON Parse</option>
        <option value="JSON Stringify">JSON Stringify</option>
      </select>
    </div>
  );
};
