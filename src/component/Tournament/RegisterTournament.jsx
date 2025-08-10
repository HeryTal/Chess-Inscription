import React, { useState } from 'react';
import axios from 'axios';
import './RegisterTournament.css';
import {
  FaRegEdit,
  FaAlignLeft,
  FaImage,
  FaCloudUploadAlt,
  FaTimes,
  FaCheck
} from 'react-icons/fa';
import Swal from 'sweetalert2'

function sanitizeTableName(name) {
  return name.replace(/[^a-zA-Z0-9_]/g, '_');
}

export default function RegisterTournament({ open, onClose, setTableName }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');

  if (!open) return null;

  const loadImage = (e) => {
    const image = e.target.files[0];
    setFile(image);
    setPreview(URL.createObjectURL(image));
  };

  const saveTournament = async (e) => {
    e.preventDefault();
    if (!file || !name || !description) {
      Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "just fill the blank!",
});
      return;
    }
    const tableNameSanitized = sanitizeTableName(name);
    try {
      await axios.post('http://localhost:3002/create-table', {
        tableName: name
      });
      const formData = new FormData();
      formData.append('file', file);
      formData.append('titre', name);
      formData.append('description', description);
      await axios.post('http://localhost:3002/api/tournament', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setTableName(tableNameSanitized);
      Swal.fire({
  title: "Tournoi ajouté!",
  icon: "success",
  draggable: true
});
      onClose();
    } catch (error) {
      setMessage('Erreur lors de la création du tournoi ou de la table');
      console.error(error);
      alert('Erreur lors de la création du tournoi. Vérifiez les données.');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(31, 28, 44, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: '#1F1c2c',
        padding: '2rem',
        borderRadius: '15px',
        width: '90%',
        maxWidth: '500px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
        border: '1px solid #928DAB',
      }}>
        <h2 className="tournament-form-title">Créer un nouveau tournoi</h2>

        <form onSubmit={saveTournament}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#928DAB', marginBottom: '0.5rem' }}>
              <FaRegEdit /> Nom du tournoi
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '8px',
                border: '1px solid #928DAB',
                backgroundColor: 'rgba(146, 141, 171, 0.1)',
                color: 'white',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#928DAB', marginBottom: '0.5rem' }}>
              <FaAlignLeft /> Description
            </label>
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '8px',
                border: '1px solid #928DAB',
                backgroundColor: 'rgba(146, 141, 171, 0.1)',
                color: 'white',
                outline: 'none',
                resize: 'vertical',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#928DAB', marginBottom: '0.5rem' }}>
              <FaImage /> Affiche du tournoi
            </label>
            <div style={{
              border: '2px dashed #928DAB',
              borderRadius: '8px',
              padding: '1.5rem',
              textAlign: 'center',
              cursor: 'pointer',
              backgroundColor: 'rgba(146, 141, 171, 0.05)',
              position: 'relative',
            }}>
              <input
                type="file"
                accept="image/*"
                onChange={loadImage}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'pointer',
                }}
              />
              <div style={{ color: '#928DAB', marginBottom: '0.5rem' }}>
                <FaCloudUploadAlt size={32} />
              </div>
              <p style={{ color: '#928DAB', margin: 0 }}>
                Glissez-déposez une image ou cliquez pour sélectionner
              </p>
              <p style={{ color: '#928DAB', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                Formats supportés: JPG, PNG, GIF
              </p>
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  style={{ marginTop: '1rem', maxWidth: '100%', borderRadius: '8px' }}
                />
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button
              type="button"
              onClick={onClose}
              className="cancel-tournament-btn"
              style={{
                background: 'transparent',
                border: '1px solid #928DAB',
                color: '#928DAB',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FaTimes /> Annuler
            </button>
            <button
              type="submit"
              className="create-tournament-btn"
              style={{
                backgroundColor: '#928DAB',
                color: 'white',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FaCheck /> Créer le tournoi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
