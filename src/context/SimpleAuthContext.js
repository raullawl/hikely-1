import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);

  const register = async (userData) => {
    try {
      // Cek email duplikat
      const emailExists = users.find(user => user.email === userData.email);
      if (emailExists) {
        return { success: false, message: 'Email sudah terdaftar' };
      }

      // Tambah user baru
      const newUser = {
        id: Date.now().toString(),
        ...userData
      };

      setUsers(prev => [...prev, newUser]);
      return { success: true, message: 'Registrasi berhasil' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const login = async (email, password) => {
    try {
      // Cari user
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        return { success: false, message: 'Email atau password salah' };
      }

      setCurrentUser(user);
      setIsLoggedIn(true);
      return { success: true, message: 'Login berhasil' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  const value = {
    isLoggedIn,
    currentUser,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};