import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import DashboardPage from './pages/DashboardPage';
import RecordsPage from './pages/RecordsPage';
import NotFound from './pages/NotFound';
import { RecordProvider } from './context/RecordContext';
import './index.css';

function App() {
  return (
    <RecordProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/records" element={<RecordsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </Router>
    </RecordProvider>
  );
}

export default App;
