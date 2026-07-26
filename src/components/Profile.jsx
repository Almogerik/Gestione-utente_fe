import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { updateUser } from '../services/userService';
import './Profile.css';

const Profile = () => {
  const { user, logout, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    
    // Initialiser le formulaire avec les données de l'utilisateur
    setFormData({
      firstname: user.firstname || '',
      lastname: user.lastname || '',
      email: user.email || '',
      password: '',
      confirmPassword: ''
    });
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      // Validation des mots de passe si renseignés
      if (formData.password && formData.password !== formData.confirmPassword) {
        setError('Les mots de passe ne correspondent pas');
        setIsLoading(false);
        return;
      }

      // Préparer les données à mettre à jour
      const updateData = {
        firstname: formData.firstname,
        lastname: formData.lastname,
        email: formData.email,
      };

      // Ajouter le mot de passe seulement si renseigné
      if (formData.password) {
        updateData.password = formData.password;
      }

      // Mettre à jour via l'API
      const updatedUser = await updateUser(user.id, updateData);
      
      // Mettre à jour le contexte avec les nouvelles données
      if (updateUserProfile) {
        updateUserProfile(updatedUser);
      }
      
      setSuccess('Profil mis à jour avec succès !');
      
      // Réinitialiser les champs de mot de passe
      setFormData({
        ...formData,
        password: '',
        confirmPassword: ''
      });
      
    } catch (err) {
      setError(err.message || 'Erreur lors de la mise à jour du profil');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="profile-container">
      <nav className="navbar">
        <div className="nav-left">
          <span className="nav-item">Auth</span>
        </div>
        
        <div className="nav-right">
          <div className="profile active">
            <span className="profile-icon">👤</span>
            <span className="profile-name">
              {user.firstname || user.lastname 
                ? `${user.firstname} ${user.lastname}` 
                : user.email}
            </span>
          </div>
          <button onClick={() => navigate('/home')} className="nav-btn">
            Accueil
          </button>
          <button onClick={() => navigate('/users')} className="nav-btn">
            Gérer utilisateurs
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Déconnexion
          </button>
        </div>
      </nav>

      <main className="main-content">
        <div className="profile-card">
          <h1>Mon Profil</h1>
          
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label htmlFor="firstname">Prénom</label>
              <input
                type="text"
                id="firstname"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastname">Nom</label>
              <input
                type="text"
                id="lastname"
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-divider">
              <span>Changer le mot de passe (optionnel)</span>
            </div>

            <div className="form-group">
              <label htmlFor="password">Nouveau mot de passe</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Laisser vide pour ne pas changer"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Laisser vide pour ne pas changer"
              />
            </div>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Profile;
