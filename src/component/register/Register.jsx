import React,{useState} from "react";
import './Register.css';
import { Link } from 'react-router-dom';
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import axios from "axios";

const Register = () => {

    const[email, SetEmail] = useState('') 
    const[name, SetName] = useState('') 
    const[password, SetPassword] = useState('')

    //user has to entered
    const createUser = () => {

        if (!name || !email || !password) {
            alert('Please fill all fields');
            return;
        }
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }
        // Connexion avec le serveur avec cette API à l'aide d'axios
        axios.post('http://localhost:3002/register', {
          Email: email,
          Name: name,
          Password: password,
        })
        .then((response) => {
          console.log('User has been created', response.data);
        })
        .catch((error) => {
          console.error('Error creating user:', error.response?.data || error.message);
        });
      };


  return (

   

    <div className="register-wrapper">
      <div className="register-container">
        <div className="register-form">
          <div className="form-header">
            <h2>Welcome to Chess Tournament</h2>
            <h3>SIGN UP</h3>
          </div>
          
          <form  onSubmit={(e) => {
    e.preventDefault();
    createUser();
}}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <div className="input-with-icon">
                <FaUser className="input-icon" />
                <input 
                  type="text" 
                  id="username" 
                  placeholder="Enter your username"
                  onChange={(event)=>{
                    SetName(event.target.value)
                  }} 
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <div className="input-with-icon">
                <FaEnvelope className="input-icon" />
                <input 
                  type="email" 
                  id="email" 
                  placeholder="...@gmail.com"
                  onChange={(event)=>{
                    SetEmail(event.target.value)
                  }}  
                  required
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
                    SetPassword(event.target.value)
                  }} 
                  required
                  minLength="6"
                />
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="register-button">Register</button>
              <p className="login-link">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;