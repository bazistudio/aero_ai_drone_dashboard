import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import MissionOverview from './components/MissionOverview';


function App() {
  return (
       <div style={{ 
      backgroundColor: 'var(--bg-primary)',
      color: 'var(--text-primary)',
      minHeight: '100vh'
    }}>
      <Navbar />
      <Sidebar />
      <MissionOverview />
    </div>
  );
}

export default App;
