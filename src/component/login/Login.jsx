import React,{useState}from "react";
import './Login.css';
import { Link,useNavigate } from 'react-router-dom';
import logo from '../images/logo.JPG';
import { FaUser, FaLock, FaChessKnight } from "react-icons/fa";
import axios from "axios";

const Login = () => {


    const[loginName, setLoginName] = useState('') 
    const[loginPassword, setLoginPassword] = useState('')
    const navigateto = useNavigate()


    const loginUser = async (e) => {
        e.preventDefault();
        
        console.log("Envoi:", { loginName, loginPassword }); // Debug front 1
    
        try {
            const response = await axios.post('http://localhost:3002/login', {
                LoginName: loginName,
                LoginPassword: loginPassword
            });
            
            console.log("Réponse serveur:", response.data); // Debug front 2
            
            if (response.data.success) {
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('user', JSON.stringify(response.data.user));
                navigateto('/dashboard');
            } else {
                alert(response.data.message || "Échec de connexion");
            }
        } catch (error) {
            console.error("Erreur complète:", error);
            console.log("Réponse d'erreur:", error.response?.data);
            alert(error.response?.data?.message || "Erreur de connexion");
        }
    };


  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-image">
          <img src={logo} alt="Chess Tournament Logo" />
          <div className="logo-icon">
            <FaChessKnight />
          </div>
        </div>
        
        <div className="login-form">
          <h2>Welcome to Chess Tournament</h2>
          <form onSubmit={loginUser}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <div className="input-with-icon">
                <FaUser className="input-icon" />
                <input 
                  type="text" 
                  id="username" 
                  placeholder="Enter your username" 
                  onChange={(event)=>{
                    setLoginName(event.target.value)
                  }} 
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <FaLock className="input-icon" />
                <input 
                  type="password" 
                  id="password" 
                  placeholder="Enter your password" 
                  onChange={(event)=>{
                    setLoginPassword(event.target.value)
                  }} 
                />
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="login-button">Login</button>
              <p className="signup-link">
                Don't have an account? <Link to="/register">Sign up</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;