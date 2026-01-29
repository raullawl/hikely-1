import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { COLORS, SIZES } from '../constants';
import MLEngine from '../utils/MLEngine';

export default function AITestPanel({ onUpdate }) {
  const simulateBeginnerData = async () => {
    const beginnerSessions = [
      { level: 'ringan', duration: '1 hari', weather: 'cerah', checkedItems: ['Air minum', 'Makanan ringan'] },
      { level: 'ringan', duration: '1 hari', weather: 'cerah', checkedItems: ['Air minum', 'Sepatu hiking'] },
    ];

    for (const session of beginnerSessions) {
      await MLEngine.recordHikingSession(session);
    }
    
    Alert.alert('Simulasi', 'Data beginner ditambahkan');
    onUpdate && onUpdate();
  };

  const simulateIntermediateData = async () => {
    const intermediateSessions = [
      { level: 'sedang', duration: '1 hari', weather: 'dingin', checkedItems: ['Air minum', 'Jaket tebal', 'Headlamp'] },
      { level: 'sedang', duration: '>1 hari', weather: 'cerah', checkedItems: ['Tenda', 'Sleeping bag', 'Peralatan masak'] },
      { level: 'sedang', duration: '1 hari', weather: 'hujan', checkedItems: ['Jas hujan', 'Cover bag'] },
      { level: 'berat', duration: '1 hari', weather: 'cerah', checkedItems: ['Kompas', 'Trekking pole'] },
      { level: 'sedang', duration: '>1 hari', weather: 'dingin', checkedItems: ['Tenda', 'Jaket tebal'] },
    ];

    for (const session of intermediateSessions) {
      await MLEngine.recordHikingSession(session);
    }
    
    Alert.alert('Simulasi', 'Data intermediate ditambahkan - Level naik!');
    onUpdate && onUpdate();
  };

  const simulateAdvancedData = async () => {
    const advancedSessions = [
      { level: 'berat', duration: '>1 hari', weather: 'hujan', checkedItems: ['Kompas', 'Sleeping bag', 'Jas hujan', 'Tenda'] },
      { level: 'berat', duration: '>1 hari', weather: 'dingin', checkedItems: ['Kompas', 'Jaket tebal', 'Sleeping bag'] },
      { level: 'berat', duration: '>1 hari', weather: 'hujan', checkedItems: ['Jas hujan', 'Cover bag', 'Kompas'] },
      { level: 'berat', duration: '>1 hari', weather: 'cerah', checkedItems: ['Kompas', 'Trekking pole', 'Tenda'] },
      { level: 'berat', duration: '>1 hari', weather: 'hujan', checkedItems: ['Semua item advanced'] },
    ];

    for (const session of advancedSessions) {
      await MLEngine.recordHikingSession(session);
    }
    
    Alert.alert('Simulasi', 'Data advanced ditambahkan - Level ADVANCED!');
    onUpdate && onUpdate();
  };

  const clearData = async () => {
    MLEngine.userProfile.hikingHistory = [];
    MLEngine.userProfile.experienceLevel = 'beginner';
    MLEngine.userProfile.frequentItems = {};
    await MLEngine.saveUserProfile();
    
    Alert.alert('Reset', 'Data AI direset ke beginner');
    onUpdate && onUpdate();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🤖 AI Test Panel</Text>
      
      <TouchableOpacity style={styles.button} onPress={simulateBeginnerData}>
        <Text style={styles.buttonText}>Simulasi Beginner (2 pendakian)</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={simulateIntermediateData}>
        <Text style={styles.buttonText}>Simulasi Intermediate (5 pendakian)</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={simulateAdvancedData}>
        <Text style={styles.buttonText}>Simulasi Advanced (5 pendakian berat)</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={clearData}>
        <Text style={styles.buttonText}>Reset AI Data</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SIZES.md,
    backgroundColor: COLORS.light,
  },
  title: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.md,
    textAlign: 'center',
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: SIZES.sm,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.xs,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: COLORS.danger,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    fontWeight: 'bold',
  },
});