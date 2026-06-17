import React, { useState, useRef } from 'react';
import { FiDownload, FiPrinter } from 'react-icons/fi';
import '../styles/CardDesign.css';

function CardDesign({ members, settings }) {
  const [selectedMember, setSelectedMember] = useState(members.length > 0 ? 0 : null);
  const [cardSettings, setCardSettings] = useState({
    backgroundColor: '#FF6B6B',
    textColor: '#FFFFFF',
    accentColor: '#4ECDC4',
    showLogo: true,
    showQR: true
  });
  const cardRef = useRef();

  if (!members.length) {
    return (
      <div className="card-design">
        <p>Üyelik kartı tasarlamak için önce üye ekleyiniz.</p>
      </div>
    );
  }

  const member = members[selectedMember];

  const printCard = () => {
    const printWindow = window.open('', '', 'height=400,width=600');
    printWindow.document.write(`
      <html>
        <head><title>Üyelik Kartı Baskısı</title></head>
        <body>
          <div id="card" style="
            width: 85.6mm;
            height: 53.98mm;
            background: ${cardSettings.backgroundColor};
            color: ${cardSettings.textColor};
            padding: 20px;
            font-family: ${settings.fontFamily};
            border-radius: 15px;
            box-sizing: border-box;
            margin: 20px;
          ">
            <h2>${member.firstName} ${member.lastName}</h2>
            <p>Telefon: ${member.phone}</p>
            <p>Paket: ${member.lessonPackage}</p>
            <p>Kayıt: ${member.registrationDate}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 250);
  };

  return (
    <div className="card-design">
      <div className="card-header">
        <h1>Üyelik Kartı Tasarımı</h1>
        <div className="header-buttons">
          <button className="btn-primary" onClick={printCard}>
            <FiPrinter /> Yazdır
          </button>
        </div>
      </div>

      <div className="card-container">
        <div className="card-selector">
          <h3>Üye Seçin</h3>
          <select onChange={(e) => setSelectedMember(Number(e.target.value))} value={selectedMember}>
            {members.map((m, idx) => (
              <option key={idx} value={idx}>
                {m.firstName} {m.lastName}
              </option>
            ))}
          </select>
        </div>

        <div className="card-preview">
          <div
            ref={cardRef}
            className="membership-card"
            style={{
              backgroundColor: cardSettings.backgroundColor,
              color: cardSettings.textColor,
              fontFamily: settings.fontFamily
            }}
          >
            <div className="card-front">
              <div className="card-header-section">
                <h2>{member.firstName} {member.lastName}</h2>
              </div>
              <div className="card-body">
                <p><strong>Telefon:</strong> {member.phone}</p>
                <p><strong>Paket:</strong> {member.lessonPackage}</p>
                <p><strong>Üyelik:</strong> {member.membershipType}</p>
              </div>
              <div className="card-footer">
                <p>Kayıt: {member.registrationDate}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card-settings">
          <h3>Kart Ayarları</h3>
          <div className="setting-group">
            <label>Arka Plan Rengi</label>
            <input
              type="color"
              value={cardSettings.backgroundColor}
              onChange={(e) => setCardSettings({...cardSettings, backgroundColor: e.target.value})}
            />
          </div>
          <div className="setting-group">
            <label>Yazı Rengi</label>
            <input
              type="color"
              value={cardSettings.textColor}
              onChange={(e) => setCardSettings({...cardSettings, textColor: e.target.value})}
            />
          </div>
          <div className="setting-group">
            <label>Vurgu Rengi</label>
            <input
              type="color"
              value={cardSettings.accentColor}
              onChange={(e) => setCardSettings({...cardSettings, accentColor: e.target.value})}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardDesign;
