import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    navigate('/');
    return null;
  }

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-left">
          <span className="nav-item">Auth</span>
        </div>
        
        <div className="nav-right">
          <div className="profile" onClick={() => navigate('/profile')}>
            <span className="profile-icon">👤</span>
            <span className="profile-name">
              {user.firstname || user.lastname 
                ? `${user.firstname} ${user.lastname}` 
                : user.email}
            </span>
          </div>
          <button onClick={() => navigate('/users')} className="manage-btn">
            Gérer utilisateurs
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Déconnexion
          </button>
        </div>
      </nav>

      <main className="main-content">
        <h1 className="welcome-message">
          Bienvenue {user.firstname || user.lastname 
            ? `${user.firstname} ${user.lastname}` 
            : user.email}
        </h1>
      </main>
    </div>
  );
};

export default Home;
