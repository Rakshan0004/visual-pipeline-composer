import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="app-container">
      <div className="app-body">
        <aside className="app-sidebar">
          <PipelineToolbar />
        </aside>
        <main className="canvas-area">
          <PipelineUI />
          <SubmitButton />
        </main>
      </div>
    </div>
  );
}

export default App;
