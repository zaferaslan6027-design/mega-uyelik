import React from 'react';
import { FiHome, FiUserPlus, FiFileText, FiCreditCard, FiMessageCircle, FiSettings } from 'react-icons/fi';
import '../styles/Sidebar.css';

function Sidebar({ currentPage, setCurrentPage }) {
  const menuItems = [
    { id: 'dashboard', label: 'Ana Sayfa', icon: FiHome },
    { id: 'registry', label: 'Üye Kayıt', icon: FiUserPlus },
    { id: 'reports', label: 'Raporlar', icon: FiFileText },
    { id: 'card', label: 'Üyelik Kartı', icon: FiCreditCard },
    { id: 'whatsapp', label: 'WhatsApp', icon: FiMessageCircle },
    { id: 'settings', label: 'Ayarlar', icon: FiSettings }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-section">
          <h1>MEGA</h1>
          <p>ÜYELİK</p>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`menu-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <Icon className="menu-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p>v1.0.0</p>
      </div>
    </div>
  );
}

export default Sidebar;
