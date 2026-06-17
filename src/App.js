import React, { useState, useEffect } from 'react';
import './styles/App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MemberRegistry from './pages/MemberRegistry';
import Reports from './pages/Reports';
import CardDesign from './pages/CardDesign';
import WhatsApp from './pages/WhatsApp';
import Settings from './pages/Settings';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [members, setMembers] = useState([]);
  const [settings, setSettings] = useState({
    logoUrl: 'https://via.placeholder.com/600x600?text=MEGA+ÜYELİK',
    companyName: 'MEGA ÜYELİK',
    companyPhone: '+90 555 123 45 67',
    companyEmail: 'info@megauyelik.com',
    currency: 'TL',
    fontFamily: 'Poppins',
    primaryColor: '#FF6B6B',
    secondaryColor: '#4ECDC4'
  });

  useEffect(() => {
    const savedMembers = localStorage.getItem('members');
    const savedSettings = localStorage.getItem('settings');
    if (savedMembers) setMembers(JSON.parse(savedMembers));
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  useEffect(() => {
    localStorage.setItem('members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <Dashboard members={members} settings={settings} />;
      case 'registry':
        return <MemberRegistry members={members} setMembers={setMembers} settings={settings} />;
      case 'reports':
        return <Reports members={members} settings={settings} />;
      case 'card':
        return <CardDesign members={members} settings={settings} />;
      case 'whatsapp':
        return <WhatsApp members={members} settings={settings} />;
      case 'settings':
        return <Settings settings={settings} setSettings={setSettings} />;
      default:
        return <Dashboard members={members} settings={settings} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="content-area">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
