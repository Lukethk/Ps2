import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import FormularioBomberos from './components/FormularioBomberos';
import HistorialFormularios from './components/HistorialFormularios';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/formulario" element={<FormularioBomberos />} />
            <Route path="/historial" element={<HistorialFormularios />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App; 