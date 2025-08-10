import React, { useEffect, useState } from 'react';
import './Profile.css';
import { FaEdit } from 'react-icons/fa';
import axios from 'axios';
import userAvatar from '../../assets/user.png';
import CreateInfo from './CreateInfo';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [showFormInfo, setShowFormInfo] = useState(false);
  const [refreshKey, setRefreshKey] = useState(Date.now()); // 🔄 Forcer le reload

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user'));
    setUser(u);

    if (u?.id) {
      axios.get(`http://localhost:3002/api/userinfo/${u.id}`)
        .then((res) => {
          console.log("Infos utilisateur chargées :", res.data.data);
          if (res.data.success) {
            setUserInfo(res.data.data);
          }
        })
        .catch((err) =>
          console.error("Erreur lors du chargement des infos supplémentaires :", err)
        );
    }
  }, [refreshKey]); // 🔄 Recharge à chaque modification

  const handleCloseForm = () => {
    setShowFormInfo(false);
    setRefreshKey(Date.now()); // 🔁 Déclenche le useEffect pour recharger
  };

  if (!user) return <p>Chargement...</p>;

  return (

    
<div className='body-container'>

    <div className="profile-container">
      <CreateInfo open={showFormInfo} onClose={handleCloseForm} userInfo={userInfo} />

      <div className="profile-content">
        {/* Avatar avec cache-busting */}
        <img
          key={userInfo?.photo} // <- Ajout important !
          src={
            userInfo?.photo
              ? `http://localhost:3002/images/${userInfo.photo}?v=${refreshKey}`
              : userAvatar
          }
          alt="Photo de profil"
          className="profile-avatar"
        />

        <h2>Mon profil</h2>
        <p><strong>Nom :</strong> {user.name}</p>
        <p><strong>Email :</strong> {user.email}</p>

        <button className="edit-btn" onClick={() => setShowFormInfo(true)}>
          <FaEdit />
        </button>

        {userInfo && (
          <div className="profile-details">
            <p><strong>Bio :</strong> {userInfo.bio}</p>
            <p><strong>Club :</strong> {userInfo.nom_club}</p>
            <p><strong>Rating :</strong> {userInfo.rating}</p>
            <p><strong>Profil Chess.com :</strong>{' '}
              <a href={`https://www.chess.com/member/${userInfo.chess_com}`} target="_blank" rel="noopener noreferrer">
                {userInfo.chess_com}
              </a>
            </p>
            <p><strong>Date de naissance :</strong> {new Date(userInfo.birthday).toLocaleDateString()}</p>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
