import Toolbar from './Toolbar';

function App() {
  return (
    <div className="App">
      <h1>Dynamic Toolbar Project</h1>
      <p>Click a button to see its unique message:</p>
      
      {/* This renders everything  built in Toolbar.jsx */}
      <Toolbar />
    </div>
  );
}

export default App;