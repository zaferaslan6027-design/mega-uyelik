import React from 'react';
import { FiUsers, FiTrendingUp, FiDollarSign, FiCalendar } from 'react-icons/fi';
import '../styles/Dashboard.css';

function Dashboard({ members, settings }) {
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.status === 'aktif').length;
  const totalRevenue = members.reduce((sum, m) => sum + (parseFloat(m.paymentAmount) || 0), 0);
  const thisMonthMembers = members.filter(m => {
    const joinDate = new Date(m.registrationDate);
    const now = new Date();
    return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
  }).length;

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-icon" style={{ color }}>
        <Icon size={32} />
      </div>
      <div className="stat-content">
        <p className="stat-label">{label}</p>
        <h3 className="stat-value">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Ana Sayfa</h1>
        <p>Hoş geldiniz, {settings.companyName}</p>
      </div>

      <div className="stats-grid">
        <StatCard icon={FiUsers} label="Toplam Üyeler" value={totalMembers} color="#FF6B6B" />
        <StatCard icon={FiTrendingUp} label="Aktif Üyeler" value={activeMembers} color="#4ECDC4" />
        <StatCard icon={FiDollarSign} label="Toplam Gelir" value={`${totalRevenue.toFixed(2)} ${settings.currency}`} color="#95E1D3" />
        <StatCard icon={FiCalendar} label="Bu Ay Katılanlar" value={thisMonthMembers} color="#F38181" />
      </div>

      <div className="dashboard-content">
        <div className="recent-members">
          <h2>Son Katılan Üyeler</h2>
          <div className="members-list">
            {members.slice(-5).reverse().map((member, idx) => (
              <div key={idx} className="member-item">
                <div className="member-info">
                  <h4>{member.firstName} {member.lastName}</h4>
                  <p>{member.phone}</p>
                </div>
                <div className="member-status" style={{
                  backgroundColor: member.status === 'aktif' ? '#4ECDC4' : '#95E1D3'
                }}>
                  {member.status === 'aktif' ? 'Aktif' : 'Pasif'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
