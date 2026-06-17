import React, { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import '../styles/MemberRegistry.css';

function MemberRegistry({ members, setMembers, settings }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    membershipType: 'monthly',
    lessonPackage: 'package-5',
    paymentAmount: '',
    currency: settings.currency,
    paymentDate: new Date().toISOString().split('T')[0],
    status: 'aktif',
    registrationDate: new Date().toISOString().split('T')[0],
    lessonsUsed: 0
  });

  const membershipTypes = {
    weekly: '1 Haftalık',
    monthly: '1 Aylık',
    quarterly: '3 Aylık',
    halfYearly: '6 Aylık',
    yearly: '1 Yıllık'
  };

  const lessonPackages = {
    'package-5': '5 Ders',
    'package-10': '10 Ders',
    'package-15': '15 Ders',
    'package-unlimited': 'Sınırsız'
  };

  const handleAddMember = () => {
    if (formData.firstName && formData.lastName && formData.phone) {
      if (editingId !== null) {
        const updatedMembers = members.map((m, idx) => idx === editingId ? formData : m);
        setMembers(updatedMembers);
        setEditingId(null);
      } else {
        setMembers([...members, formData]);
      }
      resetForm();
      setShowForm(false);
    }
  };

  const handleEdit = (index) => {
    setFormData(members[index]);
    setEditingId(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm('Bu üyeyi silmek istediğinizden emin misiniz?')) {
      setMembers(members.filter((_, i) => i !== index));
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      membershipType: 'monthly',
      lessonPackage: 'package-5',
      paymentAmount: '',
      currency: settings.currency,
      paymentDate: new Date().toISOString().split('T')[0],
      status: 'aktif',
      registrationDate: new Date().toISOString().split('T')[0],
      lessonsUsed: 0
    });
    setEditingId(null);
  };

  const filteredMembers = members.filter(m =>
    m.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.phone.includes(searchTerm)
  );

  return (
    <div className="member-registry">
      <div className="registry-header">
        <h1>Üye Kayıt</h1>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); resetForm(); }}>
          <FiPlus /> Yeni Üye Ekle
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <div className="form-grid">
            <div className="form-group">
              <label>İsim</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                placeholder="İsim girin"
              />
            </div>
            <div className="form-group">
              <label>Soyisim</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                placeholder="Soyisim girin"
              />
            </div>
            <div className="form-group">
              <label>Telefon</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="+90 555 123 45 67"
              />
            </div>
            <div className="form-group">
              <label>Üyelik Tipi</label>
              <select value={formData.membershipType} onChange={(e) => setFormData({...formData, membershipType: e.target.value})}>
                {Object.entries(membershipTypes).map(([key, value]) => (
                  <option key={key} value={key}>{value}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Ders Paketi</label>
              <select value={formData.lessonPackage} onChange={(e) => setFormData({...formData, lessonPackage: e.target.value})}>
                {Object.entries(lessonPackages).map(([key, value]) => (
                  <option key={key} value={key}>{value}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Ödeme Tutarı</label>
              <input
                type="number"
                value={formData.paymentAmount}
                onChange={(e) => setFormData({...formData, paymentAmount: e.target.value})}
                placeholder="Tutar girin"
              />
            </div>
            <div className="form-group">
              <label>Para Birimi</label>
              <select value={formData.currency} onChange={(e) => setFormData({...formData, currency: e.target.value})}>
                <option value="TL">TL</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </div>
            <div className="form-group">
              <label>Durum</label>
              <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="aktif">Aktif</option>
                <option value="pasif">Pasif</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-save" onClick={handleAddMember}>
              {editingId !== null ? 'Güncelle' : 'Kaydet'}
            </button>
            <button className="btn-cancel" onClick={() => { setShowForm(false); resetForm(); }}>
              İptal
            </button>
          </div>
        </div>
      )}

      <div className="search-box">
        <FiSearch />
        <input
          type="text"
          placeholder="Üye ara (ad, soyad, telefon)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="members-table">
        <table>
          <thead>
            <tr>
              <th>İsim</th>
              <th>Telefon</th>
              <th>Üyelik Tipi</th>
              <th>Ders Paketi</th>
              <th>Ödeme</th>
              <th>Durum</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map((member, idx) => (
              <tr key={idx}>
                <td>{member.firstName} {member.lastName}</td>
                <td>{member.phone}</td>
                <td>{membershipTypes[member.membershipType]}</td>
                <td>{lessonPackages[member.lessonPackage]}</td>
                <td>{member.paymentAmount} {member.currency}</td>
                <td><span className={`status ${member.status}`}>{member.status === 'aktif' ? 'Aktif' : 'Pasif'}</span></td>
                <td>
                  <button className="btn-icon" onClick={() => handleEdit(idx)}><FiEdit2 /></button>
                  <button className="btn-icon delete" onClick={() => handleDelete(idx)}><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MemberRegistry;
