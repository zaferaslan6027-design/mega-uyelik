import React, { useState } from 'react';
import { FiSave, FiUpload } from 'react-icons/fi';
import '../styles/Settings.css';

function Settings({ settings, setSettings }) {
  const [tempSettings, setTempSettings] = useState(settings);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempSettings({ ...tempSettings, logoUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setSettings(tempSettings);
    alert('Ayarlar başarıyla kaydedildi!');
  };

  const fontFamilies = ['Poppins', 'Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana'];

  return (
    <div className="settings">
      <div className="settings-header">
        <h1>Ayarlar</h1>
        <button className="btn-save" onClick={handleSave}>
          <FiSave /> Kaydet
        </button>
      </div>

      <div className="settings-grid">
        <div className="settings-section">
          <h2>Kurumsal Bilgiler</h2>
          <div className="setting-item">
            <label>Şirket Adı</label>
            <input
              type="text"
              value={tempSettings.companyName}
              onChange={(e) => setTempSettings({...tempSettings, companyName: e.target.value})}
            />
          </div>
          <div className="setting-item">
            <label>Telefon</label>
            <input
              type="tel"
              value={tempSettings.companyPhone}
              onChange={(e) => setTempSettings({...tempSettings, companyPhone: e.target.value})}
            />
          </div>
          <div className="setting-item">
            <label>E-posta</label>
            <input
              type="email"
              value={tempSettings.companyEmail}
              onChange={(e) => setTempSettings({...tempSettings, companyEmail: e.target.value})}
            />
          </div>
          <div className="setting-item">
            <label>Varsayılan Para Birimi</label>
            <select value={tempSettings.currency} onChange={(e) => setTempSettings({...tempSettings, currency: e.target.value})}>
              <option value="TL">TL</option>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>Tasarım Ayarları</h2>
          <div className="setting-item">
            <label>Yazı Karakteri</label>
            <select value={tempSettings.fontFamily} onChange={(e) => setTempSettings({...tempSettings, fontFamily: e.target.value})}>
              {fontFamilies.map(font => (
                <option key={font} value={font}>{font}</option>
              ))}
            </select>
          </div>
          <div className="setting-item">
            <label>Birincil Renk</label>
            <div className="color-picker">
              <input
                type="color"
                value={tempSettings.primaryColor}
                onChange={(e) => setTempSettings({...tempSettings, primaryColor: e.target.value})}
              />
              <span>{tempSettings.primaryColor}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>İkincil Renk</label>
            <div className="color-picker">
              <input
                type="color"
                value={tempSettings.secondaryColor}
                onChange={(e) => setTempSettings({...tempSettings, secondaryColor: e.target.value})}
              />
              <span>{tempSettings.secondaryColor}</span>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h2>Logo Yönetimi</h2>
          <div className="logo-preview">
            <img src={tempSettings.logoUrl} alt="Logo" />
          </div>
          <div className="setting-item">
            <label><FiUpload /> Logo Yükle</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              style={{ display: 'none' }}
              id="logo-upload"
            />
            <button onClick={() => document.getElementById('logo-upload').click()} className="btn-upload">
              Dosya Seç
            </button>
            <p className="info-text">Önerilen boyut: 600x600px</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
