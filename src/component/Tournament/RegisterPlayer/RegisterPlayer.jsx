import React, { useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaBirthdayCake,
  FaChess,
  FaEnvelope,
  FaTransgender,
  FaCamera,
  FaCloudUploadAlt,
  FaCheck,
  FaTimes
} from "react-icons/fa";

export default function RegisterPlayer({ open, onClose, tableName }) {
  const [form, setForm] = useState({
    name: "",
    birthday: "",
    rating: "",
    email: "",
    gender: "",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  if (!open) return null;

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

    if (!tableName) {
      alert("❌ Nom de table non défini !");
      return;
    }

    if (!file || !form.name || !form.birthday || !form.email || !form.gender) {
      alert("❌ Veuillez remplir tous les champs requis.");
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);
    for (const key in form) {
      formData.append(key, form[key]);
    }

    try {
      const url = `http://localhost:3002/api/${tableName}`;
      await axios.post(url, formData);
      alert("✅ Joueur enregistré !");
      onClose();
    } catch (error) {
      console.error("❌ Erreur lors de l'envoi :", error);
      alert("Erreur lors de l'enregistrement du joueur.");
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2 className="tournament-form-title">Inscription du joueur</h2>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            {/* Photo à gauche */}
            <div style={{ minWidth: '180px', flex: '0 0 180px' }}>
              <label style={labelStyle}>
                <FaCamera /> Photo du joueur
              </label>
              <div style={dropzoneStyle}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  style={fileInputStyle}
                />
                <div style={{ color: "#928DAB", marginBottom: "0.5rem" }}>
                  <FaCloudUploadAlt size={32} />
                </div>
                <p style={{ color: "#928DAB", margin: 0 }}>
                  Glissez-déposez une photo ou cliquez
                </p>
                <p style={{ color: "#928DAB", fontSize: "0.8rem", marginTop: "0.5rem" }}>
                  Formats supportés: JPG, PNG
                </p>
                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    style={{ marginTop: "1rem", maxWidth: "100%", borderRadius: "8px" }}
                  />
                )}
              </div>
            </div>
            {/* Inputs à droite */}
            <div style={{ flex: 1 }}>
              {/* CHAMPS DU FORMULAIRE */}
              {[
                { label: "Nom", icon: <FaUser />, name: "name", type: "text" },
                { label: "Date de naissance", icon: <FaBirthdayCake />, name: "birthday", type: "date" },
                { label: "Rating", icon: <FaChess />, name: "rating", type: "text" },
                { label: "Email", icon: <FaEnvelope />, name: "email", type: "email" },
              ].map(({ label, icon, name, type }) => (
                <div style={{ marginBottom: "1.5rem" }} key={name}>
                  <label style={labelStyle}>
                    {icon} {label}
                  </label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required={name !== "rating"}
                    style={inputStyle}
                  />
                </div>
              ))}
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={labelStyle}>
                  <FaTransgender /> Sexe
                </label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                >
                  <option value="">-- Sélectionnez --</option>
                  <option value="Homme">Homme</option>
                  <option value="Femme">Femme</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
            </div>
          </div>
          {/* BOUTONS */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={cancelBtn}
            >
              <FaTimes /> Annuler
            </button>
            <button
              type="submit"
              style={submitBtn}
            >
              <FaCheck /> Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Styles identiques à ceux de RegisterTournament
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(31, 28, 44, 0.8)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "#1F1c2c",
  padding: "2rem",
  borderRadius: "15px",
  width: "90%",
  maxWidth: "500px",
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
  border: "1px solid #928DAB",
};

const labelStyle = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  color: "#928DAB",
  marginBottom: "0.5rem",
};

const inputStyle = {
  width: "100%",
  padding: "0.8rem",
  borderRadius: "8px",
  border: "1px solid #928DAB",
  backgroundColor: "rgba(146, 141, 171, 0.1)",
  color: "white",
  outline: "none",
  boxSizing: "border-box",
};

const dropzoneStyle = {
  border: "2px dashed #928DAB",
  borderRadius: "8px",
  padding: "1.5rem",
  textAlign: "center",
  cursor: "pointer",
  backgroundColor: "rgba(146, 141, 171, 0.05)",
  position: "relative",
};

const fileInputStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  opacity: 0,
  cursor: "pointer",
};

const cancelBtn = {
  background: "transparent",
  border: "1px solid #928DAB",
  color: "#928DAB",
  padding: "0.6rem 1rem",
  borderRadius: "8px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
};

const submitBtn = {
  backgroundColor: "#928DAB",
  color: "white",
  padding: "0.6rem 1rem",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
};
