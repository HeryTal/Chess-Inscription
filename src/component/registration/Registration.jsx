import React, { useState, useEffect } from 'react';
import './Registration.css';
import axios from 'axios';
import { FaUser, FaChess, FaBirthdayCake, FaEnvelope, FaTrophy, FaCamera } from 'react-icons/fa';
import { IoMdContacts } from 'react-icons/io';
import logo from '../../assets/logo.JPG';

const Registration = () => {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    elo: '',
    birthday: '',
    email: '',
    tournament: ''
  });
  const [tournaments, setTournaments] = useState([]);
  const [message, setMessage] = useState('');
  const [file, setFile] = useState(null);

  useEffect(() => {
    // Récupère la liste des tournois pour le select
    axios.get('http://localhost:3002/api/tournament')
      .then(res => {
        setTournaments(res.data.data || []);
      })
      .catch(() => setTournaments([]));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("❌ Veuillez télécharger une photo.");
      return;
    }

    if (!form.name || !form.birthday || !form.email || !form.tournament) {
      alert("❌ Veuillez remplir tous les champs requis.");
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);
    for (const key in form) {
      formData.append(key, form[key]);
    }

    try {
      const url = `http://localhost:3002/api/${form.tournament}`;
      await axios.post(url, formData);
      setMessage("✅ Inscription réussie !");
      setForm({
        name: '',
        contact: '',
        elo: '',
        birthday: '',
        email: '',
        tournament: ''
      });
      setFile(null);
    } catch (error) {
      console.error("❌ Erreur lors de l'envoi :", error);
      setMessage("Erreur lors de l'inscription.");
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1F1c2c 0%, #23213a 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 0',
    }}>
      <div
        className="registration-form-container"
        style={{
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
          borderRadius: '24px',
          background: 'rgba(255,255,255,0.85)',
          padding: '48px 32px',
          width: '100%',
          maxWidth: '480px',
          transition: 'box-shadow 0.3s, transform 0.3s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 16px 48px 0 rgba(31, 38, 135, 0.45)';
          e.currentTarget.style.transform = 'scale(1.03)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(31, 38, 135, 0.37)';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <img src={logo} alt="logo" style={{ width: 80, borderRadius: '50%', boxShadow: '0 2px 8px #23213a ', marginBottom: 12 }} />
          <h2 style={{
            fontFamily: 'Permanent Marker, cursive',
            fontSize: '2rem',
            color: '#0d1a3a',
            marginBottom: 8,
            letterSpacing: 2,
            textShadow: '0 2px 8px #23213a ',
          }}>Inscription au tournoi</h2>
        </div>
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          {/* Nom */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontWeight: 600, color: '#34495e', marginBottom: 6, display: 'block' }}>Nom</label>
            <div style={{ position: 'relative' }}>
              <FaUser style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#23213a ', fontSize: 18 }} />
              <input type="text" name="name" value={form.name} onChange={handleChange} required style={{
                width: '100%',
                padding: '14px 15px 14px 44px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: 16,
                transition: 'all 0.3s',
                marginTop: 2,
              }} />
            </div>
          </div>
          {/* Rating */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontWeight: 600, color: '#34495e', marginBottom: 6, display: 'block' }}>Rating</label>
            <div style={{ position: 'relative' }}>
              <FaChess style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#0d1a3a', fontSize: 18 }} />
              <input type="number" name="rating" value={form.rating} onChange={handleChange} required style={{
                width: '100%',
                padding: '14px 15px 14px 44px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: 16,
                transition: 'all 0.3s',
                marginTop: 2,
              }} />
            </div>
          </div>
          {/* Contact */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontWeight: 600, color: '#34495e', marginBottom: 6, display: 'block' }}>Contact</label>
            <div style={{ position: 'relative' }}>
              <IoMdContacts style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#23213a ', fontSize: 18 }} />
              <input type="text" name="contact" value={form.contact} onChange={handleChange} style={{
                width: '100%',
                padding: '14px 15px 14px 44px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: 16,
                transition: 'all 0.3s',
                marginTop: 2,
              }} />
            </div>
          </div>
          {/* Date de naissance */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontWeight: 600, color: '#34495e', marginBottom: 6, display: 'block' }}>Date de naissance</label>
            <div style={{ position: 'relative' }}>
              <FaBirthdayCake style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#0d1a3a', fontSize: 18 }} />
              <input type="date" name="birthday" value={form.birthday} onChange={handleChange} required style={{
                width: '100%',
                padding: '14px 15px 14px 44px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: 16,
                transition: 'all 0.3s',
                marginTop: 2,
              }} />
            </div>
          </div>
          {/* Email */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontWeight: 600, color: '#34495e', marginBottom: 6, display: 'block' }}>Email</label>
            <div style={{ position: 'relative' }}>
              <FaEnvelope style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#23213a ', fontSize: 18 }} />
              <input type="email" name="email" value={form.email} onChange={handleChange} required style={{
                width: '100%',
                padding: '14px 15px 14px 44px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: 16,
                transition: 'all 0.3s',
                marginTop: 2,
              }} />
            </div>
          </div>
          {/* Tournoi */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontWeight: 600, color: '#34495e', marginBottom: 6, display: 'block' }}>Tournoi</label>
            <div style={{ position: 'relative' }}>
              <FaTrophy style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#0d1a3a', fontSize: 18 }} />
              <select name="tournament" value={form.tournament} onChange={handleChange} required style={{
                width: '100%',
                padding: '14px 15px 14px 44px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: 16,
                transition: 'all 0.3s',
                marginTop: 2,
                background: '#f8f8f8',
              }}>
                <option value="">Sélectionner un tournoi</option>
                {tournaments.map(t => (
                  <option key={t.id} value={t.titre}>{t.titre}</option>
                ))}
              </select>
            </div>
          </div>
          {/* Photo */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ fontWeight: 600, color: '#34495e', marginBottom: 6, display: 'block' }}>Photo</label>
            <div style={{ position: 'relative' }}>
              <FaCamera style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#23213a ', fontSize: 18 }} />
              <input type="file" name="photo" accept="image/*" onChange={handleFileChange} required style={{
                width: '100%',
                padding: '14px 15px 14px 44px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: 16,
                background: '#f8f8f8',
                transition: 'all 0.3s',
                marginTop: 2,
              }} />
            </div>
          </div>
          <button type="submit" style={{
            width: '100%',
            padding: '14px',
            background: 'linear-gradient(90deg, #0d1a3a 0%, #23213a  100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: 16,
            fontWeight: 600,
            cursor: 'pointer',
            marginTop: 10,
            boxShadow: '0 2px 8px #23213a ',
            transition: 'background 0.3s, transform 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(90deg, #23213a  0%, #0d1a3a 100%)'; e.currentTarget.style.transform = 'scale(1.04)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(90deg, #0d1a3a 0%, #23213a  100%)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >S'inscrire</button>
        </form>
        {message && <p style={{ textAlign: 'center', color: message.includes('✅') ? '#23213a ' : '#d32f2f', fontWeight: 600, marginTop: 18 }}>{message}</p>}
      </div>
    </div>
  );
};

export default Registration;