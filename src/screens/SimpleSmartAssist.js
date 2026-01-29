import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';

export default function SmartAssistScreen() {
  const testAlert = () => {
    console.log('Button pressed!');
    Alert.alert('Test', 'Button berfungsi!');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Smart Assist</Text>
        <Text style={styles.subtitle}>Tools Pendakian</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Tools</Text>
        
        <TouchableOpacity style={styles.actionCard} onPress={testAlert}>
          <Ionicons name="partly-sunny" size={SIZES.iconLg} color={COLORS.warning} />
          <Text style={styles.actionTitle}>Test Button</Text>
          <Text style={styles.actionDescription}>Tekan untuk test</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard} 
          onPress={() => Alert.alert('Cuaca', 'Cerah, 25°C')}
        >
          <Ionicons name="partly-sunny" size={SIZES.iconLg} color={COLORS.warning} />
          <Text style={styles.actionTitle}>Cek Cuaca</Text>
          <Text style={styles.actionDescription}>Kondisi cuaca</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard} 
          onPress={() => Alert.alert('Emergency', 'Whistle, First aid kit, Headlamp')}
        >
          <Ionicons name="medical" size={SIZES.iconLg} color={COLORS.danger} />
          <Text style={styles.actionTitle}>Emergency Kit</Text>
          <Text style={styles.actionDescription}>Perlengkapan darurat</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard} 
          onPress={() => Alert.alert('Kalori', 'Durasi: 6 jam\nKalori: 1800 kcal')}
        >
          <Ionicons name="calculator" size={SIZES.iconLg} color={COLORS.success} />
          <Text style={styles.actionTitle}>Kalkulator Kalori</Text>
          <Text style={styles.actionDescription}>Hitung kebutuhan energi</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard} 
          onPress={() => Alert.alert('Waktu', 'Jarak: 8 km\nPemula: 4 jam')}
        >
          <Ionicons name="time" size={SIZES.iconLg} color={COLORS.primary} />
          <Text style={styles.actionTitle}>Estimasi Waktu</Text>
          <Text style={styles.actionDescription}>Perkiraan waktu tempuh</Text>
        </TouchableOpacity>

      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kontak Darurat</Text>
        
        <TouchableOpacity 
          style={styles.emergencyCard} 
          onPress={() => Alert.alert('Basarnas', 'Nomor: 115')}
        >
          <Ionicons name="call" size={SIZES.iconLg} color={COLORS.danger} />
          <Text style={styles.emergencyName}>Basarnas</Text>
          <Text style={styles.emergencyNumber}>115</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.emergencyCard} 
          onPress={() => Alert.alert('Polisi', 'Nomor: 110')}
        >
          <Ionicons name="shield" size={SIZES.iconLg} color={COLORS.danger} />
          <Text style={styles.emergencyName}>Polisi</Text>
          <Text style={styles.emergencyNumber}>110</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  header: {
    padding: SIZES.md,
    backgroundColor: COLORS.primary,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.xs,
  },
  subtitle: {
    fontSize: SIZES.body,
    color: COLORS.white,
    opacity: 0.9,
  },
  section: {
    padding: SIZES.md,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  actionCard: {
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radius,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    elevation: 2,
    alignItems: 'center',
  },
  actionTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SIZES.xs,
    textAlign: 'center',
  },
  actionDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: SIZES.xs,
    textAlign: 'center',
  },
  emergencyCard: {
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radiusLg,
    alignItems: 'center',
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.danger,
  },
  emergencyName: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SIZES.xs,
  },
  emergencyNumber: {
    fontSize: SIZES.h4,
    color: COLORS.danger,
    fontWeight: 'bold',
    marginTop: SIZES.xs,
  },
  messageBox: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radius,
    elevation: 2,
  },
  messageText: {
    fontSize: SIZES.body,
    color: COLORS.text,
    textAlign: 'center',
  },
});