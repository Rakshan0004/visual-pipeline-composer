import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const outputName = data?.outputName ?? id.replace('customOutput-', 'output_');
  const outputType = data?.outputType ?? 'Text';

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      icon="📤"
      type="output"
      badge={outputType}
      metadata={[{ label: 'Name', value: outputName }]}
      inputs={[{ id: 'value' }]}
    />
  );
};

export const OutputNodeConfig = ({ id, data, updateNodeField }) => {
  const outputName = data?.outputName ?? id.replace('customOutput-', 'output_');
  const outputType = data?.outputType ?? 'Text';

  return (
    <>
      <div className="config-group">
        <label className="config-label">Name</label>
        <input
          type="text"
          className="config-input"
          value={outputName}
          onChange={(e) => updateNodeField(id, 'outputName', e.target.value)}
        />
      </div>
      <div className="config-group">
        <label className="config-label">Type</label>
        <select
          className="config-select"
          value={outputType}
          onChange={(e) => updateNodeField(id, 'outputType', e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </>
  );
};
