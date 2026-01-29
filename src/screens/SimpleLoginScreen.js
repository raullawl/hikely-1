import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { COLORS, SIZES } from '../constants';

export default function SimpleLoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email === 'test@test.com' && password === '123456') {
      onLogin();
    } else {
      Alert.alert('Error', 'Gunakan: test@test.com / 123456');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏔️ Hikely Login</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email: test@test.com"
        value={email}
        onChangeText={setEmail}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Password: 123456"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Masuk</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: SIZES.md,
    backgroundColor: COLORS.light,
  },
  title: {
    fontSize: SIZES.h1,
    textAlign: 'center',
    marginBottom: SIZES.xl,
    color: COLORS.primary,
  },
  input: {
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.radius,
    fontSize: SIZES.body,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: SIZES.md,
    borderRadius: SIZES.radius,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    fontWeight: 'bold',
  },
});