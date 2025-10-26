import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <div>
     <header>
        <h1>Aero AI Dashboard</h1>
        <ThemeToggle />
      </header>
    </div>
  );
}

export default App;
