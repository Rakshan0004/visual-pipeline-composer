import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const inputName = data?.inputName ?? id.replace('customInput-', 'input_');
  const inputType = data?.inputType ?? 'Text';

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      icon="📥"
      type="input"
      badge={inputType}
      metadata={[{ label: 'Name', value: inputName }]}
      outputs={[{ id: 'value' }]}
    />
  );
};

export const InputNodeConfig = ({ id, data, updateNodeField }) => {
  const inputName = data?.inputName ?? id.replace('customInput-', 'input_');
  const inputType = data?.inputType ?? 'Text';

  return (
    <>
      <div className="config-group">
        <label className="config-label">Name</label>
        <input
          type="text"
          className="config-input"
          value={inputName}
          onChange={(e) => updateNodeField(id, 'inputName', e.target.value)}
        />
      </div>
      <div className="config-group">
        <label className="config-label">Type</label>
        <select
          className="config-select"
          value={inputType}
          onChange={(e) => updateNodeField(id, 'inputType', e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </>
  );
};
