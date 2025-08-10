import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Accordion, AccordionSummary, AccordionDetails,
  Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper,
  IconButton, TextField
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';

export default function TournamentList() {
  const [tournaments, setTournaments] = useState([]);
  const [players, setPlayers] = useState({});
  const [editMode, setEditMode] = useState({});

  // Charger les noms de tournoi
  const [tournamentError, setTournamentError] = useState("");
  useEffect(() => {
    axios.get("http://localhost:3002/api/tournament")
      .then(res => {
        console.log('RAW RESPONSE:', res.data);
        if (res.data && Array.isArray(res.data.data)) {
          setTournaments(res.data.data);
          setTournamentError("");
          console.log('TOURNOIS:', res.data.data);
        } else {
          setTournaments([]);
          setTournamentError("Aucun tournoi trouvé ou format de données inattendu.");
          console.log('TOURNOIS:', undefined);
        }
      })
      .catch(err => {
        setTournaments([]);
        setTournamentError("Erreur lors du chargement des tournois.");
        console.error('Erreur tournoi:', err);
      });
  }, []);

  // Charger les joueurs d’un tournoi au clic
  const handleLoadPlayers = (tournament) => {
    // Use tournament.titre as tableName
    const tableName = tournament.titre || tournament;
    if (!players[tableName]) {
      axios.get(`http://localhost:3002/api/players/${tableName}`)
        .then(res => {
          // Defensive: ensure players is always an array
          if (res.data && Array.isArray(res.data.data)) {
            setPlayers(prev => ({ ...prev, [tableName]: res.data.data }));
          } else if (res.data && res.data.data && typeof res.data.data === 'object') {
            setPlayers(prev => ({ ...prev, [tableName]: Object.values(res.data.data) }));
          } else {
            setPlayers(prev => ({ ...prev, [tableName]: [] }));
          }
        })
        .catch(err => console.error(err));
    }
  };


  return (
    <div style={{ padding: 24 }}>
      <Typography variant="h4" gutterBottom>Registered Tournaments</Typography>

      {tournamentError && (
        <Typography color="error" style={{ marginBottom: 16 }}>{tournamentError}</Typography>
      )}
      {(Array.isArray(tournaments) ? tournaments : []).length === 0 && !tournamentError && (
        <Typography color="textSecondary" style={{ marginBottom: 16 }}>Aucun tournoi à afficher.</Typography>
      )}
      {(Array.isArray(tournaments) ? tournaments : []).map((tournament, idx) => {
        const tableName = tournament.titre || tournament.name || tournament;
        return (
          <Accordion key={idx} onChange={() => handleLoadPlayers(tournament)}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">🏆 {tableName}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>👤 Player</TableCell>
                      <TableCell>Birthday</TableCell>
                      <TableCell>Rating</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Photo</TableCell>
                      <TableCell align="center">Edit</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(players[tableName] || []).length > 0 ? (
                      players[tableName].map((player) => (
                        <TableRow key={player.id}>
                          <TableCell>{player.name}</TableCell>
                          <TableCell>{player.birthday}</TableCell>
                          <TableCell>{player.rating}</TableCell>
                          <TableCell>{player.email}</TableCell>
                          <TableCell>{player.gender}</TableCell>
                          <TableCell>
                            {player.url ? (
                              <img src={player.url} alt={player.name} style={{ width: 40, height: 40, borderRadius: '50%' }} />
                            ) : '—'}
                          </TableCell>
                          <TableCell align="center">
                            {editMode.tournament === tableName && editMode.playerId === player.id ? (
                              <IconButton onClick={handleSave}>
                                <CheckIcon color="success" />
                              </IconButton>
                            ) : (
                              <IconButton>
                                <EditIcon />
                              </IconButton>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} align="center">Aucun joueur inscrit</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </div>
  );
}
