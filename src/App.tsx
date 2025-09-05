import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DetectionInterface from './components/DetectionInterface';
import ScanningDashboard from './components/ScanningDashboard';
import AwarenessHub from './components/AwarenessHub';
import LandingPage from './components/LandingPage';
import { mockDetectionResults, mockAlerts, mockScanResults, mockScamAlerts } from './utils/mockData';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleGetStarted = () => {
    setCurrentView('dashboard');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  if (currentView === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard detectionResults={mockDetectionResults} alerts={mockAlerts} />;
      case 'detection':
        return <DetectionInterface />;
      case 'scanning':
        return <ScanningDashboard scanResults={mockScanResults} />;
      case 'awareness':
        return <AwarenessHub scamAlerts={mockScamAlerts} />;
      default:
        return <Dashboard detectionResults={mockDetectionResults} alerts={mockAlerts} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        activeTab={activeTab}
        onTabChange={handleTabChange}
        notifications={mockAlerts.length}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;