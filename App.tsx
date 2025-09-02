import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { SchoolProvider } from './contexts/SchoolContext';
import Header from './components/Header';
import ShowSchools from './pages/ShowSchools';
import AddSchool from './pages/AddSchool';

function App() {
  return (
    <SchoolProvider>
      <HashRouter>
        <div className="min-h-screen bg-black text-white font-sans">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<ShowSchools />} />
              <Route path="/add" element={<AddSchool />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </SchoolProvider>
  );
}

export default App;