import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CaseDashboard from './pages/CaseDashboard';
import CaseDetail from './pages/CaseDetail';

function App() {
  return (
    <Router>
      <div className="font-sans antialiased bg-slate-50 min-h-screen text-slate-900">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<SignupPage />} />
          <Route path="/dashboard" element={<CaseDashboard />} />
          <Route path="/cases/:id" element={<CaseDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
