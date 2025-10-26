import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <div>
      <header>
        <h1>Aero AI Dashboard</h1>
        <div className="card">
          <h2 className="text-primary">Welcome to Aero AI</h2>
          <p className="text-secondary">Your dashboard adapts to your theme.</p>
          <button className="button">Click Me</button>
        </div>
        <ThemeToggle />
        <div className="bg-secondary" style={{ padding: '2rem' }}>
  <div className="card">Card Component</div>
  <input className="input" placeholder="Input field" />
  <button className="button">Primary Button</button>
</div>

      </header>
    </div>
  );
}

export default App;
