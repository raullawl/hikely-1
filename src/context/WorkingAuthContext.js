import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const user = await AsyncStorage.getItem('currentUser');
      if (user) {
        setCurrentUser(JSON.parse(user));
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log('Error checking login:', error);
    }
    setLoading(false);
  };

  const register = async (userData) => {
    try {
      const existingUsers = await AsyncStorage.getItem('users');
      const users = existingUsers ? JSON.parse(existingUsers) : [];
      
      const emailExists = users.find(user => user.email === userData.email);
      if (emailExists) {
        return { success: false, message: 'Email sudah terdaftar' };
      }

      const newUser = { id: Date.now(), ...userData };
      users.push(newUser);
      await AsyncStorage.setItem('users', JSON.stringify(users));
      
      return { success: true, message: 'Registrasi berhasil' };
    } catch (error) {
      return { success: false, message: 'Gagal mendaftar' };
    }
  };

  const login = async (email, password) => {
    try {
      const existingUsers = await AsyncStorage.getItem('users');
      const users = existingUsers ? JSON.parse(existingUsers) : [];
      
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) {
        return { success: false, message: 'Email atau password salah' };
      }

      await AsyncStorage.setItem('currentUser', JSON.stringify(user));
      setCurrentUser(user);
      setIsLoggedIn(true);
      
      return { success: true, message: 'Login berhasil' };
    } catch (error) {
      return { success: false, message: 'Gagal login' };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('currentUser');
      setCurrentUser(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.log('Error logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      currentUser,
      loading,
      register,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};