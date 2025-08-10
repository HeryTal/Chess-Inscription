import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaUser, FaBirthdayCake, FaChess, FaEnvelope,
  FaCamera, FaCloudUploadAlt, FaCheck, FaTimes
} from "react-icons/fa";
import './CreateInfo.css';

export default function CreateInfo({ open, onClose, userInfo }) {
  const [form, setForm] = useState({
    birthday: "",
    rating: "",
    bio: "",
    chess_com: "",
    nom_club: ""
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    setUser(u);
  }, []);

  useEffect(() => {
    if (userInfo) {
      setForm({
        birthday: userInfo.birthday || "",
        rating: userInfo.rating || "",
        bio: userInfo.bio || "",
        chess_com: userInfo.chess_com || "",
        nom_club: userInfo.nom_club || ""
      });

      if (userInfo.photo) {
        setPreview(`http://localhost:3002/images/${userInfo.photo}`);
      }
    }
  }, [userInfo]);

  if (!open || !user) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const image = e.target.files[0];
    setFile(image);
    setPreview(URL.createObjectURL(image));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("user_id", user.id);
    for (const key in form) {
      formData.append(key, form[key]);
    }

    if (file) {
      formData.append("file", file);
    }

    try {
      if (userInfo?.id) {
        await axios.patch(`http://localhost:3002/api/userinfo/${userInfo.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Profil mis à jour !");
      } else {
        await axios.post("http://localhost:3002/api/userinfo", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Informations enregistrées !");
      }
      onClose();
    } catch (error) {
      console.error("❌ Erreur :", error);
      alert("Erreur d’enregistrement.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        <h2>Informations personnelles</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-grid">
            {/* Colonne gauche : photo + bio */}
            <div className="modal-left">
              <label htmlFor="file-upload"><FaCamera /> Photo de profil</label>
              <input id="file-upload" type="file" accept="image/*" onChange={handleImage} />
              <div className="photo-preview">
                {preview ? (
                  <img src={preview} alt="preview" />
                ) : (
                  <div className="placeholder">
                    <FaCloudUploadAlt size={48} />
                    <p>Ajoutez une photo</p>
                  </div>
                )}
              </div>
              <label><FaUser /> Bio</label>
              <textarea name="bio" value={form.bio} onChange={handleChange} required />
            </div>

            {/* Colonne droite : données utilisateur */}
            <div className="modal-right">
              <label><FaBirthdayCake /> Date de naissance</label>
              <input type="date" name="birthday" value={form.birthday} onChange={handleChange} required />

              <label><FaChess /> Rating</label>
              <input type="number" name="rating" value={form.rating} onChange={handleChange} />

              <label><FaChess /> Chess.com</label>
              <input type="text" name="chess_com" value={form.chess_com} onChange={handleChange} />

              <label><FaEnvelope /> Nom du club</label>
              <input type="text" name="nom_club" value={form.nom_club} onChange={handleChange} />
            </div>
          </div>

          {/* Boutons */}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              <FaTimes /> Annuler
            </button>
            <button type="submit" className="btn-submit">
              <FaCheck /> Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
