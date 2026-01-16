import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';

const Navigation = () => (
  <nav className="bg-secondary text-white p-4 shadow-lg">
    <div className="container mx-auto flex justify-between items-center">
      <Link to="/" className="text-xl font-bold tracking-wider hover:text-gray-200">
        ALTENOT Manager
      </Link>
      <div className="space-x-6">
        <Link to="/" className="hover:text-primary transition">Dashboard</Link>
        <Link to="/inventario" className="hover:text-primary transition">Inventario</Link>
        <span className="text-sm text-gray-400">|</span>
        <span className="text-sm text-gray-300">Admin</span>
      </div>
    </div>
  </nav>
);

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Navigation />
        <main className="container mx-auto py-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inventario" element={<Inventory />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
