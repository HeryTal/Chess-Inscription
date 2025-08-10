import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { styled } from '@mui/material/styles';
import { FaSearch } from 'react-icons/fa';

import { FaTrash, FaFilePdf, FaEdit } from 'react-icons/fa';
import {
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  TextField,InputAdornment 
} from '@mui/material';

// Cellule stylisée
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

// Ligne stylisée
const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

// Titre
const StyledDialogTitle = styled(DialogTitle)({
  fontSize: '1.8rem',
  fontWeight: 'bold',
  textAlign: 'center',
  color: '#333',
  letterSpacing: '1px',
  paddingBottom: '0.5rem',
});

// Bouton de fermeture
const RedButton = styled(Button)({
  marginTop: '1rem',
  backgroundColor: '#d32f2f',
  color: '#fff',
  '&:hover': {
    backgroundColor: '#b71c1c',
  },
});

// Bouton d'action avec effet hover
const IconButton = styled('button')(({ color }) => ({
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  fontSize: '1rem',
  marginRight: '0.5rem',
  color: color || '#999',
  transition: 'color 0.3s ease',
  '&:hover': {
    color:
      color === '#d32f2f'
        ? '#ff1744'
        : color === '#4CAF50'
        ? '#81c784'
        : '#64b5f6',
  },
}));

export default function ListPlayerTournament({ open, onClose, tableName }) {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fonction pour recharger la liste des joueurs
  const reloadPlayers = () => {
    setLoading(true);
    axios
      .get(`http://localhost:3002/api/players/${tableName}`)
      .then((res) => {
        setPlayers(Array.isArray(res.data) ? res.data : res.data.data || []);
        setError(null);
      })
      .catch(() => {
        setError("Erreur lors du chargement des joueurs");
        setPlayers([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (open && tableName) {
      reloadPlayers();
    }
  }, [open, tableName]);

  const handleEdit = (player) => {
    alert(`Modifier le joueur : ${player.name}`);
  };

   const deleteplayer = async(playerId) =>{
     try{
       await axios.delete(`http://localhost:3002/api/players/${tableName}/${playerId}`);
       reloadPlayers();
     } catch(error){
       console.log(error)
     }
   }

  const handlePrintPDF = (player) => {
    alert(`Impression PDF pour le joueur : ${player.name}`);
  };

  const filteredPlayers = players.filter((player) =>
    player.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!open) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      <StyledDialogTitle>Liste des joueurs du tournoi</StyledDialogTitle>

      {/* BARRE DE RECHERCHE */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', margin: '0 1.5rem 1rem 1.5rem' }}>
        <TextField
  label="Rechercher un joueur"
  variant="outlined"
  size="small"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <FaSearch />
      </InputAdornment>
    ),
  }}
  sx={{
    backgroundColor: '#fff',
    borderRadius: '8px',
    minWidth: '250px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  }}
/>
      </div>

      <DialogContent>
        {loading ? (
          <div style={{ padding: '1rem', textAlign: 'center' }}>Chargement...</div>
        ) : error ? (
          <div style={{ color: 'red', padding: '1rem', textAlign: 'center' }}>{error}</div>
        ) : filteredPlayers.length === 0 ? (
          <div style={{ padding: '1rem', textAlign: 'center' }}>Aucun joueur trouvé.</div>
        ) : (
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 700 }} aria-label="table personnalisée">
              <TableHead>
                <TableRow>
                  <StyledTableCell>Photo</StyledTableCell>
                  <StyledTableCell align="right">Nom</StyledTableCell>
                  <StyledTableCell align="right">Date de naissance</StyledTableCell>
                  <StyledTableCell align="right">Rating</StyledTableCell>
                  <StyledTableCell align="right">Email</StyledTableCell>
                  <StyledTableCell align="right">Sexe</StyledTableCell>
                  <StyledTableCell align="right">Action</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredPlayers.map((player, index) => (
                  <StyledTableRow key={player.id || index}>
                    <StyledTableCell component="th" scope="row">
                      <img
                        src={player.url}
                        alt="Joueur"
                        width={50}
                        height={50}
                        style={{ borderRadius: '50%' }}
                      />
                    </StyledTableCell>
                    <StyledTableCell align="right">{player.name}</StyledTableCell>
                    <StyledTableCell align="right">{player.birthday}</StyledTableCell>
                    <StyledTableCell align="right">{player.rating}</StyledTableCell>
                    <StyledTableCell align="right">{player.email}</StyledTableCell>
                    <StyledTableCell align="right">{player.gender}</StyledTableCell>
                    <StyledTableCell align="right">
                      <IconButton color="#4CAF50" onClick={() => handleEdit(player)} title="Modifier">
                        <FaEdit />
                      </IconButton>
                      <IconButton color="#d32f2f" onClick={() => deleteplayer(player.id)} title="Supprimer">
                        <FaTrash />
                      </IconButton>
                      <IconButton color="#2196f3" onClick={() => handlePrintPDF(player)} title="Imprimer PDF">
                        <FaFilePdf />
                      </IconButton>
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <RedButton onClick={onClose} variant="contained">
            Fermer
          </RedButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}
