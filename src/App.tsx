import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './app/App';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Existing pages
import Dashboard from './pages/Dashboard';
import HospitalityHub from './pages/HospitalityHub';
import LogisticsHub from './pages/LogisticsHub';
import AICommand from './pages/AICommand';
import Analytics from './pages/Analytics';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* Dashboard Routes wrapped in Layout */}
        <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
        <Route path="/hospitality" element={<DashboardLayout><HospitalityHub /></DashboardLayout>} />
        <Route path="/logistics" element={<DashboardLayout><LogisticsHub /></DashboardLayout>} />
        <Route path="/ai" element={<DashboardLayout><AICommand /></DashboardLayout>} />
        <Route path="/analytics" element={<DashboardLayout><Analytics /></DashboardLayout>} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

