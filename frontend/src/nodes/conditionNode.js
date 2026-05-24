import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const condition = data?.condition ?? 'equals';
  const value = data?.value ?? '';
  
  const conditionSymbols = {
    equals: '==',
    not_equals: '!=',
    contains: '∋',
    greater_than: '>',
  };
  const badgeSymbol = conditionSymbols[condition] || '==';

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      icon="🔀"
      type="condition"
      badge={badgeSymbol}
      metadata={[{ label: 'Value', value: value || '(empty)' }]}
      inputs={[{ id: 'input' }]}
      outputs={[
        { id: 'true', label: 'True', position: '33%' },
        { id: 'false', label: 'False', position: '66%' }
      ]}
    />
  );
};

export const ConditionNodeConfig = ({ id, data, updateNodeField }) => {
  const condition = data?.condition ?? 'equals';
  const value = data?.value ?? '';

  return (
    <>
      <div className="config-group">
        <label className="config-label">Condition Rule</label>
        <select
          className="config-select"
          value={condition}
          onChange={(e) => updateNodeField(id, 'condition', e.target.value)}
        >
          <option value="equals">Equals</option>
          <option value="not_equals">Not Equals</option>
          <option value="contains">Contains</option>
          <option value="greater_than">Greater Than</option>
        </select>
      </div>
      <div className="config-group">
        <label className="config-label">Comparison Value</label>
        <input
          type="text"
          className="config-input"
          value={value}
          onChange={(e) => updateNodeField(id, 'value', e.target.value)}
        />
      </div>
    </>
  );
};
