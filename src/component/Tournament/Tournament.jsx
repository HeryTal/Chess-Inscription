import React, { useState, useEffect } from 'react';
import './Tournament.css';
import RegisterTournament from './RegisterTournament';
import { FaSearch } from 'react-icons/fa';
import {
  
  TextField,InputAdornment 
} from '@mui/material';
import axios from 'axios';
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import RegisterPlayer from './RegisterPlayer/RegisterPlayer';
import ListPlayerTournament from './RegisterPlayer/ListPlayerTournament';
import Loading from '../../assets/loading.gif';

// Fonction utilitaire pour sécuriser le nom de la table côté front
function sanitizeTableName(name) {
  return name.replace(/[^a-zA-Z0-9_]/g, '_');
}

const Tournament = () => {
  const [showForm, setShowForm] = useState(false);
  const [showFormPlayer, setShowFormPlayer] = useState(false);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tableName, setTableName] = useState('');
  const [showFormList, setShowFormList] = useState(false);
  const [minLoading, setMinLoading] = useState(true);
  const [search, setSearch] = useState('');

  const filteredTournament = tournaments.filter((tournament) =>
    tournament.titre.toLowerCase().includes(search.toLowerCase())
  );


  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3002/api/tournament");
      console.log("Réponse de l'API :", response.data);
      setTournaments(response.data.data); // On récupère le tableau dans la clé 'data'
      setError(null);
    } catch (err) {
      console.error("Erreur API:", err);
      setError("Impossible de récupérer les données du tournoi.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchData();
    // Affiche le loading au moins 1.2s
    const timer = setTimeout(() => setMinLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const deleteTournament = async(tournamentId) =>{
    try{
      await axios.delete(`http://localhost:3002/api/tournament/${tournamentId}`);
      fetchData();
    } catch(error){
      console.log(error)
    }

  }

  // Cette fonction ferme le modal et recharge la liste
  const handleCloseForm = () => {
    setShowForm(false);
    setShowFormPlayer(false);
    setShowFormList(false);
    fetchData();

  };

  if (loading || minLoading) {
    return (
      <div className="loading" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <img src={Loading} style={{ width: '120px', height: '120px', marginBottom: '1.5rem' }} alt="Chargement..." />
        <span style={{ color: '#928DAB', fontSize: '1.3rem', fontWeight: 500, letterSpacing: '1px' }}>Chargement des tournois...</span>
      </div>
    );
  }

  if (error) {
    return <div className="error-message">Erreur : {error}</div>;
  }

  return (
    <div className="tournament-container">
      <button className="create-button" onClick={() => setShowForm(true)}>
        + Créer un tournoi
      </button>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 2rem 0' }}>
        <TextField
          placeholder="Rechercher un tournoi"
          variant="outlined"
          size="medium"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FaSearch style={{ color: '#928DAB', fontSize: '1.5rem' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            background: 'linear-gradient(90deg, #f8faff 0%, #e3e6f3 100%)',
            borderRadius: '18px',
            minWidth: '350px',
            border: 'none',
            maxWidth: '500px',
            boxShadow: '0 4px 18px rgba(146,141,171,0.13)',
            fontSize: '1.15rem',
            input: {
              padding: '1.1rem',
              fontWeight: 500,
              color: '#23213a',
              letterSpacing: '1px',
              background: 'transparent',
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#928DAB',
              borderWidth: '2px',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#23213a',
            },
            '& .MuiInputLabel-root': {
              color: '#928DAB',
              fontWeight: 600,
              fontSize: '1.1rem',
              letterSpacing: '1px',
            },
          }}
        />
      </div>
      
      <h1 className="tournament-main-title"> UPCOMING TOURNAMENT SELECTION</h1>

      <RegisterTournament 
        open={showForm} 
        onClose={handleCloseForm} 
        setTableName={setTableName}
      />

      <RegisterPlayer
        open={showFormPlayer} 
        onClose={handleCloseForm}
        tableName={tableName}
      />
      <ListPlayerTournament
      open={showFormList} 
        onClose={handleCloseForm}
        tableName={tableName}
      />

      {tournaments.length === 0 ? (
        <p className="empty-message">Aucun tournoi trouvé.</p>
      ) : (
        filteredTournament.map((tournament,index) => (
          <div className="tournament-card" key={tournament.id||index}>
            <img
              src={tournament.url}
              alt={`Tournoi - ${tournament.titre}`}
              className="tournament-image"
            />
            <div className="tournament-content">
              <h1 className="tournament-title">{tournament.titre}</h1>
              <p className="tournament-description">{tournament.description}</p>
              <div className="tournament-buttons">
                <button className="update-button"><FaEdit />Modifier</button>
                <button className="list-button" onClick={() =>{
                  setTableName(sanitizeTableName(tournament.titre));
                  setShowFormList(true)
                }}><FaEye />Les joueurs</button>
                <button className="delete-button" onClick={()=>deleteTournament(tournament.id)}><FaTrash />Supprimer</button>
              </div>
              <div className="participer">
                <button className="participer-btn" onClick={() =>{
                  setTableName(sanitizeTableName(tournament.titre));
                  setShowFormPlayer(true)
                }}>
                  Participer
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Tournament;
