import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => {
  const method = data?.method ?? 'GET';
  const url = data?.url ?? 'https://api.example.com/data';
  
  let hostname = '';
  try {
    hostname = new URL(url).hostname;
  } catch (e) {
    hostname = url.replace(/https?:\/\//, '').split('/')[0] || 'api.example.com';
  }

  return (
    <BaseNode
      id={id}
      data={data}
      title="API"
      icon="🌐"
      type="api"
      badge={method}
      metadata={[{ label: 'Host', value: hostname }]}
      inputs={[{ id: 'body' }]}
      outputs={[{ id: 'response' }]}
    />
  );
};

export const ApiNodeConfig = ({ id, data, updateNodeField }) => {
  const url = data?.url ?? 'https://api.example.com/data';
  const method = data?.method ?? 'GET';

  return (
    <>
      <div className="config-group">
        <label className="config-label">Request URL</label>
        <input
          type="text"
          className="config-input"
          value={url}
          onChange={(e) => updateNodeField(id, 'url', e.target.value)}
        />
      </div>
      <div className="config-group">
        <label className="config-label">HTTP Method</label>
        <select
          className="config-select"
          value={method}
          onChange={(e) => updateNodeField(id, 'method', e.target.value)}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </div>
    </>
  );
};
