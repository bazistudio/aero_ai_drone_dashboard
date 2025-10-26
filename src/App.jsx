import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import MissionOverview from './components/MissionOverview';
import AdditionalDashboardContent from './components/AdditionalDashboardContent';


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
      <AdditionalDashboardContent />
    </div>
  );
}

export default App;
