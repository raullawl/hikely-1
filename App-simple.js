import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import SimpleLoginScreen from './src/screens/SimpleLoginScreen';
import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import { COLORS } from './src/constants';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor={COLORS.primary} />
      {isLoggedIn ? (
        <BottomTabNavigator />
      ) : (
        <SimpleLoginScreen onLogin={handleLogin} />
      )}
    </NavigationContainer>
  );
}