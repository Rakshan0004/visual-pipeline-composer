from fastapi import FastAPI, Form, Request
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import json

app = FastAPI()

# Add CORS middleware to allow requests from the React frontend (running on port 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this to the frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def check_is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    # 1. Build adjacency list
    adj = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        # Ensure source and target actually exist in our nodes list
        if source in adj and target in adj:
            adj[source].append(target)

    # 2. Cycle detection using DFS
    # visited map: 0 = unvisited, 1 = visiting (in current recursion stack), 2 = visited
    visited = {node['id']: 0 for node in nodes}

    def has_cycle(u: str) -> bool:
        visited[u] = 1  # visiting
        for v in adj[u]:
            if visited[v] == 1:
                return True  # Found cycle
            if visited[v] == 0:
                if has_cycle(v):
                    return True
        visited[u] = 2  # visited
        return False

    # Check each component of the graph
    for node in nodes:
        node_id = node['id']
        if visited[node_id] == 0:
            if has_cycle(node_id):
                return False  # Has a cycle, so it is NOT a DAG

    return True  # No cycle, so it IS a DAG

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
@app.get('/pipelines/parse')  # Support GET too for backward compatibility/testing
async def parse_pipeline(request: Request):
    nodes = []
    edges = []

    # Try to parse JSON body
    try:
        body = await request.json()
        nodes = body.get('nodes', [])
        edges = body.get('edges', [])
    except Exception:
        # Fallback to Form data (x-www-form-urlencoded or multipart/form-data)
        try:
            form_data = await request.form()
            pipeline_str = form_data.get('pipeline', '')
            if pipeline_str:
                pipeline_data = json.loads(pipeline_str)
                nodes = pipeline_data.get('nodes', [])
                edges = pipeline_data.get('edges', [])
        except Exception:
            pass

    # Compute validation results
    is_dag = check_is_dag(nodes, edges)

    return {
        'num_nodes': len(nodes),
        'num_edges': len(edges),
        'is_dag': is_dag
    }
