import FlowCanvas from "../components/canvas/FlowCanvas.jsx";

const App = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-tag">Phase 1</p>
          <h1>Flow-AI</h1>
          <p className="app-subtitle">
            A minimal visual workflow editor with real backend data flow.
          </p>
        </div>
      </header>
      <main>
        <FlowCanvas />
      </main>
    </div>
  );
};

export default App;