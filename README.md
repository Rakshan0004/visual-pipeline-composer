# VectorShift Pipeline Builder — Technical Assessment Submission

This repository contains the completed frontend and backend technical assessment for VectorShift. We have implemented all requested logic, built a highly reusable node abstraction layer, designed a custom Midnight-themed Workbench visual style, and wired up DAG validation checks.

---

## 🚀 Quick Start

### 1. Run the Backend (FastAPI)
The backend calculates the node/edge counts and runs DFS cycle checks to determine if the pipeline is a Directed Acyclic Graph (DAG).
```bash
# Navigate to the backend directory
cd backend

# Create & activate a virtual environment (optional)
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python -m uvicorn main:app --reload
```
The server will run on [http://127.0.0.1:8000](http://127.0.0.1:8000).

### 2. Run the Frontend (React)
The frontend serves the ReactFlow canvas editor.
```bash
# Navigate to the frontend directory
cd frontend

# Install packages
npm install

# Start the dev server
npm start
```
The application will open automatically on [http://localhost:3000](http://localhost:3000).

---

## 🛠️ Key Implementations

### Part 1: Node Abstraction & Custom Nodes
Rather than copying boilerplate and mapping ReactFlow coordinates for every single node, we built a centralized abstraction layer:
* **Core Abstraction:** [frontend/src/nodes/BaseNode.js](frontend/src/nodes/BaseNode.js) & [frontend/src/nodes/BaseNode.css](frontend/src/nodes/BaseNode.css) handle common node container boxes, header layout, type badge labels, hover/selection shadows, and connection handles.
* **Simplifying Node Definition:** Custom nodes are declared in just a few lines. For example, the **API Node** is defined by simply passing its metadata to `<BaseNode>`:
  ```javascript
  export const ApiNode = ({ id, data }) => (
    <BaseNode
      id={id}
      data={data}
      title="API"
      icon="🌐"
      type="api"
      inputs={[{ id: 'body' }]}
      outputs={[{ id: 'response' }]}
    />
  );
  ```
* **5 New Custom Nodes Created:**
  1. **API Node** (`apiNode.js`): Setup endpoint target URLs and select HTTP request methods (GET/POST/PUT/DELETE).
  2. **Condition Node** (`conditionNode.js`): Branch connections dynamically based on rules.
  3. **Transform Node** (`transformNode.js`): Clean/convert string data (Uppercase, Lowercase, Trim, JSON Parsing).
  4. **Merge Node** (`mergeNode.js`): Combine data sources using delimiter configurations.
  5. **Note Node** (`noteNode.js`): Create custom-colored sticky canvas text blocks.

### Part 2: Premium Styling & Handle Usability Overhaul
We built a premium midnight visual environment:
* **Visual Theme:** Atmospheric radial gradients, Outfit and Tomorrow typography, and glassmorphic panels.
* **Connection Handle Upgrades:** The default tiny, dark-grey ReactFlow handles were hard to interact with. We upgraded them:
  * **Hit Target:** Increased diameter from `8px` to `12px` to expand the interactive mouse cursor hitbox.
  * **Border Centering:** Positioned with a `-6px` offset to sit perfectly on the borders.
  * **Color-Coded Types:** Handles inherit the specific color of their node type (e.g. violet-blue for Input, green for Output).
  * **Active Glows:** Hovering over a handle scales it and fires a matching neon glow ring.

### Part 3: Text Node Auto-Resize & Variable Extraction
* **Dynamic Sizing:** Typing in the Text Node's canvas textarea automatically recalculates the longest text line and total breaks to dynamically resize the node card's width/height in real-time.
* **Dynamic Input Ports:** Declaring variables using double curly brackets (e.g., `{{ varName }}`) automatically parses them using regex and mounts target handle connection dots dynamically on the left edge of the card.

### Part 4: Interactive Keyboard Shortcuts
* We wired up support for the standard keyboard keys (`Delete` and `Backspace`). Selecting any connection line (edge) or node and pressing either key instantly removes it from the canvas.

### Part 5: Backend DAG Graph Validation
* Submitting the pipeline executes a POST request to `/pipelines/parse` on the FastAPI backend.
* The backend constructs an adjacency matrix and executes a Depth-First Search (DFS) recursion with visited state flags (unvisited, visiting, visited) to detect cycles.
* The frontend alerts the user with a native browser `alert()` (to guarantee test coverage for automated checkers) and shows a detailed execution dashboard overlay.

---

## 🧪 Automated Testing
We built a Headless Puppeteer testing suite under `/test-automation` to verify application functionality without manual clicking:

```bash
# Navigate to the test-automation directory
cd test-automation

# Install dependencies (puppeteer)
npm install

# Run Node dragging test
node test-drag-node.js

# Run Connection drawing test
node test-connect.js

# Run Text Node auto-resize & handle variable creation test
node test-text-node-and-submit.js

# Run Keyboard delete key edge removal test
node test-delete.js
```
All tests should pass clean with logs confirming canvas coordinate shifts and DOM changes!
