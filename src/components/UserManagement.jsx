import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAllUsers, deleteUser, updateUser } from '../services/userService';
import './UserManagement.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    firstname: '',
    lastname: '',
    email: ''
  });

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchUsers();
  }, [user, navigate]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getAllUsers();
      setUsers(data);
      setError('');
    } catch (err) {
      setError('Erreur lors du chargement des utilisateurs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      return;
    }

    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
      setError('');
    } catch (err) {
      setError('Erreur lors de la suppression');
      console.error(err);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user.id);
    setEditForm({
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email
    });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setEditForm({ firstname: '', lastname: '', email: '' });
  };

  const handleUpdateSubmit = async (e, userId) => {
    e.preventDefault();
    try {
      const updatedUser = await updateUser(userId, editForm);
      setUsers(users.map(u => u.id === userId ? updatedUser : u));
      setEditingUser(null);
      setEditForm({ firstname: '', lastname: '', email: '' });
      setError('');
    } catch (err) {
      setError('Erreur lors de la mise à jour');
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="user-management-container">
      <nav className="navbar">
        <div className="nav-left">
          <span className="nav-item">Auth</span>
        </div>
        
        <div className="nav-right">
          <div className="profile" onClick={() => navigate('/profile')}>
            <span className="profile-icon">👤</span>
            <span className="profile-name">
              {user?.firstname || user?.lastname 
                ? `${user.firstname} ${user.lastname}` 
                : user?.email}
            </span>
          </div>
          <button onClick={() => navigate('/home')} className="nav-btn">
            Accueil
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Déconnexion
          </button>
        </div>
      </nav>

      <main className="main-content">
        <h1>Gestion des utilisateurs</h1>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Chargement...</div>
        ) : (
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Prénom</th>
                  <th>Nom</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    {editingUser === u.id ? (
                      <>
                        <td>{u.id}</td>
                        <td>
                          <input
                            type="text"
                            value={editForm.firstname}
                            onChange={(e) => setEditForm({...editForm, firstname: e.target.value})}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            value={editForm.lastname}
                            onChange={(e) => setEditForm({...editForm, lastname: e.target.value})}
                          />
                        </td>
                        <td>
                          <input
                            type="email"
                            value={editForm.email}
                            onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                          />
                        </td>
                        <td className="actions">
                          <button 
                            className="save-btn"
                            onClick={(e) => handleUpdateSubmit(e, u.id)}
                          >
                            Sauvegarder
                          </button>
                          <button 
                            className="cancel-btn"
                            onClick={handleCancelEdit}
                          >
                            Annuler
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{u.id}</td>
                        <td>{u.firstname}</td>
                        <td>{u.lastname}</td>
                        <td>{u.email}</td>
                        <td className="actions">
                          <button 
                            className="edit-btn"
                            onClick={() => handleEdit(u)}
                          >
                            Modifier
                          </button>
                          <button 
                            className="delete-btn"
                            onClick={() => handleDelete(u.id)}
                          >
                            Supprimer
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default UserManagement;
