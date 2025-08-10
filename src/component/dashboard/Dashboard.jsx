import { useState } from 'react';
import { Outlet, Link,useNavigate } from 'react-router-dom';
import './Dashboard.css';
import { FaUser, FaBars, FaTimes } from 'react-icons/fa';
import logo from '../../assets/logo.JPG';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('tournament');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
   const navigateto = useNavigate()

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  function logout(){
    localStorage.clear();
    window.location.href = '/login';
  
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-container">
          {/* Logo à gauche */}
          <div className="dashboard-logo">
            <img src={logo} alt="logo" className="logo-img" /><br />
          </div>

          {/* Bouton menu mobile */}
          <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Pages au centre */}
          <nav className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`} style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <ul className="nav-list">
              <li>
                <Link 
                  to="tournament" 
                  className={activeTab === 'tournament' ? 'active' : ''}
                  onClick={() => {
                    setActiveTab('tournament');
                    setMobileMenuOpen(false);
                  }}
                >
                  Tournament
                </Link>
              </li>
              <li>
                <Link 
                  to="player" 
                  className={activeTab === 'player' ? 'active' : ''}
                  onClick={() => {
                    setActiveTab('player');
                    setMobileMenuOpen(false);
                  }}
                >
                  Players
                </Link>
              </li>
              <li>
                <Link 
                  to="registration" 
                  className={activeTab === 'registration' ? 'active' : ''}
                  onClick={() => {
                    setActiveTab('registration');
                    setMobileMenuOpen(false);
                  }}
                >
                  Registration
                </Link>
              </li>
              <li>
                <Link 
                  to="results" 
                  className={activeTab === 'results' ? 'active' : ''}
                  onClick={() => {
                    setActiveTab('results');
                    setMobileMenuOpen(false);
                  }}
                >
                  Results
                </Link>
              </li>
              <li>
                <Link 
                  to="profile" 
                  className={activeTab === 'profile' ? 'active' : ''}
                  onClick={() => {
                    setActiveTab('profile');
                    setMobileMenuOpen(false);
                  }}
                >
                  Profile
                </Link>
              </li>
            </ul>
          </nav>
          <div className="user-section" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="user-icon">
              <FaUser />
            </div>
            <Link 
              to="/login" 
              className="logout-link"
              onClick={() =>{
                 setMobileMenuOpen(false);
                setActiveTab('login');
                logout();
              }}
            >
              Logout
            </Link>
          </div>
        </div>
      </header>
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;