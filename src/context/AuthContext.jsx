import { createContext, useState, useContext, useEffect } from 'react';
import { createUser, getAllUsers } from '../services/userService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Restaurer la session depuis localStorage au chargement
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      // Récupérer tous les utilisateurs et vérifier les credentials
      const users = await getAllUsers();
      const foundUser = users.find(u => u.email === email && u.password === password);
      
      if (foundUser) {
        // Ne pas stocker le mot de passe
        const { password, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        return { success: true };
      }
      return { success: false, error: 'Email ou mot de passe incorrect' };
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return { success: false, error: error.message || 'Erreur de connexion' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (firstname, lastname, email, password) => {
    try {
      setLoading(true);
      // Créer un nouvel utilisateur via l'API
      const newUser = await createUser({
        firstname,
        lastname,
        email,
        password
      });
      
      // Connecter automatiquement après inscription
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return { success: true };
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      return { success: false, error: error.message || 'Erreur lors de la création du compte' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateUserProfile = (updatedUser) => {
    // Ne pas stocker le mot de passe
    const { password, ...userWithoutPassword } = updatedUser;
    setUser(userWithoutPassword);
    localStorage.setItem('user', JSON.stringify(userWithoutPassword));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUserProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
