import { useMemo } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const textVal = data?.text ?? '{{input}}';
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Parse {{ variable }} patterns from data?.text
  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;
    const vars = [];
    let match;
    while ((match = regex.exec(textVal)) !== null) {
      if (!vars.includes(match[1])) {
        vars.push(match[1]);
      }
    }
    return vars;
  }, [textVal]);

  // Build dynamic input handles from variables
  const dynamicInputs = variables.map((varName) => ({
    id: varName,
    label: varName,
  }));

  // Dynamically calculate width and height based on content
  const style = useMemo(() => {
    const lines = textVal.split('\n');
    const lineCount = lines.length;
    const maxLineLength = Math.max(...lines.map((line) => line.length), 0);

    const computedWidth = Math.min(450, Math.max(175, maxLineLength * 7.0 + 32));
    const computedHeight = Math.min(350, Math.max(70, lineCount * 16 + 75));

    return {
      width: `${computedWidth}px`,
      height: `${computedHeight}px`,
    };
  }, [textVal]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      icon="📝"
      type="text"
      badge="TPL"
      metadata={[
        { label: 'Chars', value: `${textVal.length}` },
        { label: 'Vars', value: `${variables.length}` }
      ]}
      inputs={dynamicInputs}
      outputs={[{ id: 'output' }]}
      style={style}
    >
      <textarea
        className="node-textarea nodrag nowheel"
        value={textVal}
        onChange={(e) => updateNodeField(id, 'text', e.target.value)}
        placeholder="Enter text..."
      />
    </BaseNode>
  );
};

export const TextNodeConfig = ({ id, data, updateNodeField }) => {
  const textVal = data?.text ?? '{{input}}';

  return (
    <div className="config-group">
      <label className="config-label">Text Template</label>
      <textarea
        className="config-textarea"
        value={textVal}
        onChange={(e) => updateNodeField(id, 'text', e.target.value)}
        rows={4}
        placeholder="Enter text. Use {{variable_name}} to define dynamic input ports."
      />
      <p className="config-hint">
        Any variables inside double curly brackets, e.g. <code>{"{{variable}}"}</code>, will automatically create input ports on the left side of the node.
      </p>
    </div>
  );
};
