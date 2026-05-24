import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      icon="🧠"
      type="llm"
      badge="Gen-AI"
      metadata={[{ label: 'Task', value: 'Text Gen' }]}
      inputs={[
        { id: 'system', label: 'System', position: '33%' },
        { id: 'prompt', label: 'Prompt', position: '66%' },
      ]}
      outputs={[{ id: 'response' }]}
    />
  );
};

export const LLMNodeConfig = () => {
  return (
    <div className="config-info-text">
      This is a Large Language Model (LLM) node. Connect a <strong>system</strong> prompt and a user <strong>prompt</strong> (from a Text node, API node, or Input node) to execute LLM inference, and capture the output from the <strong>response</strong> handle.
    </div>
  );
};
