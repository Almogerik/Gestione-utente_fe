import { API_ENDPOINTS } from '../config/api';

// Fonction helper pour gérer les réponses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Erreur serveur' }));
    throw new Error(error.message || 'Une erreur est survenue');
  }
  return response.json();
};

// Transformer les données du backend (first_name) vers le frontend (firstname)
const transformFromBackend = (user) => {
  if (!user) return user;
  return {
    id: user.id,
    firstname: user.first_name || user.firstname,
    lastname: user.last_name || user.lastname,
    email: user.email,
    password: user.password,
  };
};

// Transformer les données du frontend (firstname) vers le backend (first_name)
const transformToBackend = (user) => {
  const backendUser = {
    first_name: user.firstname,
    last_name: user.lastname,
    email: user.email,
  };
  
  // N'inclure le mot de passe que s'il est fourni
  if (user.password) {
    backendUser.password = user.password;
  }
  
  return backendUser;
};

// GET - Récupérer tous les utilisateurs
export const getAllUsers = async () => {
  try {
    const response = await fetch(API_ENDPOINTS.USERS, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const users = await handleResponse(response);
    return users.map(transformFromBackend);
  } catch (error) {
    throw error;
  }
};

// GET - Récupérer un utilisateur par ID
export const getUserById = async (id) => {
  try {
    const response = await fetch(API_ENDPOINTS.USER_BY_ID(id), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const user = await handleResponse(response);
    return transformFromBackend(user);
  } catch (error) {
    throw error;
  }
};

// POST - Créer un nouvel utilisateur (inscription)
export const createUser = async (userData) => {
  try {
    const response = await fetch(API_ENDPOINTS.USERS, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transformToBackend(userData)),
    });
    const user = await handleResponse(response);
    return transformFromBackend(user);
  } catch (error) {
    throw error;
  }
};

// PUT - Mettre à jour un utilisateur
export const updateUser = async (id, userData) => {
  try {
    const response = await fetch(API_ENDPOINTS.USER_BY_ID(id), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transformToBackend(userData)),
    });
    const user = await handleResponse(response);
    return transformFromBackend(user);
  } catch (error) {
    throw error;
  }
};

// DELETE - Supprimer un utilisateur
export const deleteUser = async (id) => {
  try {
    const response = await fetch(API_ENDPOINTS.USER_BY_ID(id), {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return await handleResponse(response);
  } catch (error) {
    throw error;
  }
};
