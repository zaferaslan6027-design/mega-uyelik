import React, { useState } from 'react';
import { FiDownload, FiCalendar } from 'react-icons/fi';
import '../styles/Reports.css';

function Reports({ members, settings }) {
  const [reportType, setReportType] = useState('monthly');
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().split('T')[0].substring(0, 7));

  const getMonthlyReport = () => {
    const [year, month] = selectedMonth.split('-');
    return members.filter(m => {
      const date = new Date(m.registrationDate);
      return date.getFullYear().toString() === year && (date.getMonth() + 1).toString().padStart(2, '0') === month;
    });
  };

  const getYearlyReport = () => {
    const year = selectedMonth.split('-')[0];
    return members.filter(m => new Date(m.registrationDate).getFullYear().toString() === year);
  };

  const reportData = reportType === 'monthly' ? getMonthlyReport() : getYearlyReport();
  const totalRevenue = reportData.reduce((sum, m) => sum + (parseFloat(m.paymentAmount) || 0), 0);

  const exportPDF = () => {
    const content = `
MEGA ÜYELİK - ${reportType === 'monthly' ? 'AYLIK' : 'YILLIK'} RAPOR
${selectedMonth}

Üyeler:
${reportData.map(m => `${m.firstName} ${m.lastName} - ${m.phone} - ${m.paymentAmount} ${m.currency}`).join('\n')}

Toplam Üye: ${reportData.length}
Toplam Gelir: ${totalRevenue.toFixed(2)} ${settings.currency}
    `;
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `Rapor_${selectedMonth}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="reports">
      <div className="reports-header">
        <h1>Raporlar</h1>
        <p>Aylık ve Yıllık Raporlarınızı Görüntüleyin</p>
      </div>

      <div className="report-controls">
        <div className="control-group">
          <label>Rapor Tipi:</label>
          <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="monthly">Aylık Rapor</option>
            <option value="yearly">Yıllık Rapor</option>
          </select>
        </div>

        <div className="control-group">
          <label>Dönem Seçin:</label>
          <input
            type={reportType === 'monthly' ? 'month' : 'text'}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
        </div>

        <button className="btn-export" onClick={exportPDF}>
          <FiDownload /> İndir
        </button>
      </div>

      <div className="report-summary">
        <div className="summary-card">
          <h3>Toplam Üye</h3>
          <p className="big-number">{reportData.length}</p>
        </div>
        <div className="summary-card">
          <h3>Toplam Gelir</h3>
          <p className="big-number">{totalRevenue.toFixed(2)} {settings.currency}</p>
        </div>
        <div className="summary-card">
          <h3>Ortalama Ödeme</h3>
          <p className="big-number">{reportData.length > 0 ? (totalRevenue / reportData.length).toFixed(2) : '0'} {settings.currency}</p>
        </div>
      </div>

      <div className="report-table">
        <h2>{reportType === 'monthly' ? 'Aylık' : 'Yıllık'} Rapor Detayları</h2>
        <table>
          <thead>
            <tr>
              <th>İsim Soyisim</th>
              <th>Telefon</th>
              <th>Üyelik Tipi</th>
              <th>Ders Paketi</th>
              <th>Ödeme</th>
              <th>Kayıt Tarihi</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((member, idx) => (
              <tr key={idx}>
                <td>{member.firstName} {member.lastName}</td>
                <td>{member.phone}</td>
                <td>{member.membershipType}</td>
                <td>{member.lessonPackage}</td>
                <td>{member.paymentAmount} {member.currency}</td>
                <td>{member.registrationDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
