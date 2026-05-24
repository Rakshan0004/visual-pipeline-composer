// Quick test to verify the store works correctly
const { useStore } = require('./src/store');

// Get direct access to the store
const store = useStore;

console.log('Initial nodes:', store.getState().nodes.length);

// Simulate adding 3 nodes
store.getState().addNode({ id: 'test-1', type: 'customInput', position: { x: 100, y: 100 }, data: {} });
console.log('After adding node 1:', store.getState().nodes.map(n => n.id));

store.getState().addNode({ id: 'test-2', type: 'llm', position: { x: 300, y: 100 }, data: {} });
console.log('After adding node 2:', store.getState().nodes.map(n => n.id));

store.getState().addNode({ id: 'test-3', type: 'customOutput', position: { x: 500, y: 100 }, data: {} });
console.log('After adding node 3:', store.getState().nodes.map(n => n.id));

console.log('Final node count:', store.getState().nodes.length);
console.log('Test PASSED:', store.getState().nodes.length === 3 ? 'YES' : 'NO - BUG!');
