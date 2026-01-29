import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';

export default function SmartAssistScreen() {
  const [message, setMessage] = useState('🏔️ Selamat datang di Smart Assist! Pilih tools yang Anda butuhkan.');
  const [activeCard, setActiveCard] = useState(null);

  const handlePress = (index, msg) => {
    setMessage(msg);
    setActiveCard(index);
    setTimeout(() => setActiveCard(null), 200);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="flash" size={SIZES.iconLg} color={COLORS.white} />
          <View style={styles.headerText}>
            <Text style={styles.title}>Smart Assist</Text>
            <Text style={styles.subtitle}>AI-Powered Hiking Tools</Text>
          </View>
        </View>
      </View>

      <View style={styles.messageBox}>
        <Ionicons name="information-circle" size={SIZES.icon} color={COLORS.primary} />
        <Text style={styles.messageText}>{message}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ Quick Tools</Text>
        <View style={styles.toolsGrid}>
          <TouchableOpacity 
            style={[styles.toolCard, styles.weatherCard, activeCard === 0 && styles.activeCard]} 
            onPress={() => handlePress(0, '🌤️ Cuaca Hari Ini\n\n☀️ Cerah, 25°C\n💧 Kelembaban: 70%\n💨 Angin: 10 km/h\n\n✅ Kondisi ideal untuk pendakian!')}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="partly-sunny" size={SIZES.iconLg} color={COLORS.warning} />
            </View>
            <Text style={styles.cardTitle}>Cek Cuaca</Text>
            <Text style={styles.cardSubtitle}>Real-time weather</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.toolCard, styles.emergencyCard, activeCard === 1 && styles.activeCard]} 
            onPress={() => handlePress(1, '🚨 Emergency Kit Essentials\n\n✅ Whistle (peluit darurat)\n✅ First aid kit lengkap\n✅ Headlamp + baterai\n✅ Air minum extra (2L)\n✅ Emergency blanket\n✅ Powerbank + kabel\n\n📱 Jangan lupa simpan koordinat GPS!')}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="medical" size={SIZES.iconLg} color={COLORS.danger} />
            </View>
            <Text style={styles.cardTitle}>Emergency Kit</Text>
            <Text style={styles.cardSubtitle}>Safety essentials</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.toolCard, styles.calorieCard, activeCard === 2 && styles.activeCard]} 
            onPress={() => handlePress(2, '🔥 Kalkulator Kalori\n\n⏱️ Durasi: 6 jam pendakian\n🔥 Kebutuhan: 1800 kcal\n💧 Air: 3 liter\n\n🍫 Rekomendasi:\n• Energy bar: 3 buah\n• Trail mix: 2 porsi\n• Buah kering: 1 porsi')}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="calculator" size={SIZES.iconLg} color={COLORS.success} />
            </View>
            <Text style={styles.cardTitle}>Kalori</Text>
            <Text style={styles.cardSubtitle}>Energy calculator</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.toolCard, styles.timeCard, activeCard === 3 && styles.activeCard]} 
            onPress={() => handlePress(3, '⏱️ Estimasi Waktu Tempuh\n\n📏 Jarak: 8 km\n\n🟢 Pemula: 4.0 jam\n🟡 Menengah: 3.2 jam\n🔴 Mahir: 2.7 jam\n\n💡 Tips: Tambah 30% untuk istirahat')}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="time" size={SIZES.iconLg} color={COLORS.primary} />
            </View>
            <Text style={styles.cardTitle}>Waktu</Text>
            <Text style={styles.cardSubtitle}>Time estimator</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🛡️ Safety Tips</Text>
        <TouchableOpacity 
          style={[styles.safetyCard, activeCard === 4 && styles.activeCard]}
          onPress={() => handlePress(4, '🛡️ Safety Tip of the Day\n\n"Selalu beri tahu rencana detail pendakian kepada keluarga atau teman. Sertakan jalur, waktu berangkat, dan estimasi kembali."\n\n📱 Simpan kontak darurat di ponsel!')}
        >
          <Ionicons name="shield-checkmark" size={SIZES.iconLg} color={COLORS.accent} />
          <View style={styles.safetyContent}>
            <Text style={styles.safetyTitle}>Daily Safety Tip</Text>
            <Text style={styles.safetySubtitle}>Tap untuk tips keselamatan</Text>
          </View>
          <Ionicons name="chevron-forward" size={SIZES.icon} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚨 Kontak Darurat</Text>
        <View style={styles.emergencyGrid}>
          <TouchableOpacity 
            style={[styles.emergencyContactCard, activeCard === 5 && styles.activeCard]} 
            onPress={() => handlePress(5, '📞 Basarnas (Search & Rescue)\n\nNomor: 115\nLayanan: 24/7\n\n🚁 Penyelamatan darurat\n🗺️ Evakuasi medis\n📡 Koordinasi SAR')}
          >
            <Ionicons name="call" size={SIZES.iconLg} color={COLORS.danger} />
            <Text style={styles.emergencyName}>Basarnas</Text>
            <Text style={styles.emergencyNumber}>115</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.emergencyContactCard, activeCard === 6 && styles.activeCard]} 
            onPress={() => handlePress(6, '👮 Polisi\n\nNomor: 110\nLayanan: 24/7\n\n🚔 Keamanan\n📋 Laporan kehilangan\n🆘 Bantuan darurat')}
          >
            <Ionicons name="shield" size={SIZES.iconLg} color={COLORS.primary} />
            <Text style={styles.emergencyName}>Polisi</Text>
            <Text style={styles.emergencyNumber}>110</Text>
          </TouchableOpacity>
        </View>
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
    backgroundColor: COLORS.primary,
    paddingVertical: SIZES.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
  },
  headerText: {
    marginLeft: SIZES.sm,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: SIZES.caption,
    color: COLORS.white,
    opacity: 0.9,
  },
  messageBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  messageText: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
    marginLeft: SIZES.sm,
    lineHeight: 22,
  },
  section: {
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.md,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  toolCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radiusLg,
    elevation: 3,
    alignItems: 'center',
  },
  weatherCard: {
    borderTopWidth: 4,
    borderTopColor: COLORS.warning,
  },
  emergencyCard: {
    borderTopWidth: 4,
    borderTopColor: COLORS.danger,
  },
  calorieCard: {
    borderTopWidth: 4,
    borderTopColor: COLORS.success,
  },
  timeCard: {
    borderTopWidth: 4,
    borderTopColor: COLORS.primary,
  },
  activeCard: {
    transform: [{ scale: 0.95 }],
    opacity: 0.8,
  },
  cardIcon: {
    marginBottom: SIZES.sm,
  },
  cardTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  safetyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
  },
  safetyContent: {
    flex: 1,
    marginLeft: SIZES.sm,
  },
  safetyTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  safetySubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  emergencyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  emergencyContactCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    alignItems: 'center',
    elevation: 3,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.danger,
  },
  emergencyName: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SIZES.xs,
  },
  emergencyNumber: {
    fontSize: SIZES.h3,
    color: COLORS.danger,
    fontWeight: 'bold',
    marginTop: SIZES.xs,
  },
});