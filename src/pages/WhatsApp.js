import React, { useState } from 'react';
import { FiMessageCircle, FiSend, FiCheck } from 'react-icons/fi';
import '../styles/WhatsApp.css';

function WhatsApp({ members, settings }) {
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [messageContent, setMessageContent] = useState('');
  const [templateType, setTemplateType] = useState('custom');
  const [sentStatus, setSentStatus] = useState({});

  const templates = {
    welcome: `Merhaba {AD} {SOYAD},\n\nMEGA ÜYELİK ailesine hoş geldiniz!\nUzatılmış bir deneyim için uygulamamızı ziyaret etmekten çekinmeyin.\n\nİyi günler!`,
    reminder: `Merhaba {AD},\n\nUzantı tarihinize yaklaştık. Lütfen üyeliğinizi yenileyiniz.\n\nTeşekkürler!`,
    announcement: `Merhaba {AD},\n\nÖzel bir duyurumuz var. Lütfen uygulamayı kontrol ediniz.\n\nTeşekkürler!`
  };

  const handleSelectMember = (index) => {
    if (selectedMembers.includes(index)) {
      setSelectedMembers(selectedMembers.filter(i => i !== index));
    } else {
      setSelectedMembers([...selectedMembers, index]);
    }
  };

  const handleSelectAll = () => {
    if (selectedMembers.length === members.length) {
      setSelectedMembers([]);
    } else {
      setSelectedMembers(members.map((_, idx) => idx));
    }
  };

  const getMessageText = (memberIndex) => {
    const member = members[memberIndex];
    let text = messageContent || templates[templateType] || '';
    text = text.replace('{AD}', member.firstName);
    text = text.replace('{SOYAD}', member.lastName);
    text = text.replace('{TELEFON}', member.phone);
    return text;
  };

  const sendWhatsAppMessage = (memberIndex) => {
    const member = members[memberIndex];
    const message = getMessageText(memberIndex);
    const whatsappUrl = `https://wa.me/${member.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setSentStatus({ ...sentStatus, [memberIndex]: true });
  };

  const sendBulkMessages = () => {
    selectedMembers.forEach((idx) => {
      setTimeout(() => sendWhatsAppMessage(idx), 500);
    });
  };

  return (
    <div className="whatsapp-page">
      <div className="whatsapp-header">
        <h1><FiMessageCircle /> WhatsApp Mesaj Gönder</h1>
      </div>

      <div className="whatsapp-container">
        <div className="message-section">
          <h2>Mesaj Şablonu</h2>
          <select value={templateType} onChange={(e) => {
            setTemplateType(e.target.value);
            if (e.target.value !== 'custom') {
              setMessageContent(templates[e.target.value]);
            }
          }}>
            <option value="custom">Özel Mesaj</option>
            <option value="welcome">Hoş Geldiniz</option>
            <option value="reminder">Hatırlatma</option>
            <option value="announcement">Duyuru</option>
          </select>

          <textarea
            value={messageContent || templates[templateType]}
            onChange={(e) => setMessageContent(e.target.value)}
            placeholder="Mesajınızı yazın...\n{AD} - Adı\n{SOYAD} - Soyadı\n{TELEFON} - Telefonu"
            rows="6"
          />
        </div>

        <div className="members-section">
          <div className="members-header">
            <h2>Üyeleri Seçin</h2>
            <button
              className="btn-select-all"
              onClick={handleSelectAll}
            >
              {selectedMembers.length === members.length ? 'Hepsini Kaldır' : 'Tümünü Seç'}
            </button>
          </div>

          <div className="members-list-whatsapp">
            {members.map((member, idx) => (
              <div key={idx} className="member-row-whatsapp">
                <input
                  type="checkbox"
                  checked={selectedMembers.includes(idx)}
                  onChange={() => handleSelectMember(idx)}
                />
                <div className="member-info-whatsapp">
                  <p><strong>{member.firstName} {member.lastName}</strong></p>
                  <p>{member.phone}</p>
                </div>
                <button
                  className="btn-send-individual"
                  onClick={() => sendWhatsAppMessage(idx)}
                  title="WhatsApp'te Aç"
                >
                  <FiSend />
                  {sentStatus[idx] && <FiCheck className="sent-icon" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="whatsapp-footer">
        <button
          className="btn-send-bulk"
          onClick={sendBulkMessages}
          disabled={selectedMembers.length === 0}
        >
          <FiSend /> Seçilenlere Gönder ({selectedMembers.length})
        </button>
      </div>
    </div>
  );
}

export default WhatsApp;
