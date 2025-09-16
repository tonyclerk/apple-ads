import logo from './logo.svg';
import './App.css';
import Dashboard from './components/Dashboard';
import TrendChart from './components/TrendChart';
import TopList from './components/TopList';
import BiggestChanges from './components/BiggestChanges';
import Sidebar from './components/SideBar';

function App() {
  return (
    <div className="flex">
      <Sidebar />
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <div className="container mx-auto py-6">
        <h1 className="text-2xl font-bold mb-1 px-4">Overview Dashboard</h1>
        <p className="text-2x1 px-4 mb-4 ">A consolidated view of your app efficiency by storefronts and key metrics.</p>
        <Dashboard />
      </div>
    </div>
    </div>
  );
}

export default App;
