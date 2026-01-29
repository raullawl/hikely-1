import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';

export default function SmartAssistScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weatherSim, setWeatherSim] = useState('cerah');
  const [riskLevel, setRiskLevel] = useState('low');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      updateRiskLevel();
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const updateRiskLevel = () => {
    const hour = new Date().getHours();
    if (hour >= 18 || hour <= 6) setRiskLevel('medium');
    else setRiskLevel('low');
  };

  const checkWeather = () => {
    const conditions = ['cerah', 'berawan', 'hujan ringan', 'hujan deras', 'berkabut'];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    const temp = Math.floor(Math.random() * 15) + 15;
    const humidity = Math.floor(Math.random() * 40) + 60;
    const windSpeed = Math.floor(Math.random() * 20) + 5;
    
    setWeatherSim(randomCondition);
    
    Alert.alert(
      '🌤️ Kondisi Cuaca',
      `📍 Lokasi: Gunung Semeru\n🌡️ Suhu: ${temp}°C\n💧 Kelembaban: ${humidity}%\n💨 Angin: ${windSpeed} km/h\n☁️ Kondisi: ${randomCondition}\n\n${getWeatherAdvice(randomCondition)}`,
      [{ text: 'OK' }]
    );
  };

  const getWeatherAdvice = (condition) => {
    switch (condition) {
      case 'hujan deras': return '⚠️ TIDAK DISARANKAN mendaki!';
      case 'hujan ringan': return '🌧️ Siapkan jas hujan dan sepatu anti slip';
      case 'berkabut': return '🌫️ Visibility rendah, bawa GPS dan kompas';
      case 'berawan': return '☁️ Kondisi ideal untuk pendakian';
      default: return '☀️ Cuaca sempurna untuk mendaki!';
    }
  };

  const showEmergencyKit = () => {
    Alert.alert(
      '🚨 Emergency Kit Checklist',
      '✅ Whistle (peluit darurat)\n✅ Emergency blanket (selimut darurat)\n✅ First aid kit lengkap\n✅ Headlamp + baterai cadangan\n✅ Air minum extra (1-2 liter)\n✅ Makanan darurat (energy bar)\n✅ Powerbank + kabel\n✅ Nomor kontak darurat\n✅ Obat-obatan pribadi\n✅ Duct tape\n\n📱 PENTING: Simpan koordinat GPS terakhir!',
      [
        { text: 'Copy List', onPress: () => Alert.alert('Info', 'Emergency kit list tersalin!') },
        { text: 'OK' }
      ]
    );
  };

  const calculateCalories = () => {
    const hours = 6;
    const totalCalories = 1800;
    const water = 3;
    
    Alert.alert(
      'Kalkulator Kalori',
      `Durasi: ${hours} jam\nKalori: ${totalCalories} kcal\nAir: ${water} liter`,
      [{ text: 'OK' }]
    );
  };

  const estimateTime = () => {
    const km = 8;
    const beginnerTime = 4;
    const advancedTime = 2.7;
    
    Alert.alert(
      'Estimasi Waktu',
      `Jarak: ${km} km\nPemula: ${beginnerTime} jam\nMahir: ${advancedTime} jam`,
      [{ text: 'OK' }]
    );
  };

  const showSafetyTips = () => {
    const tips = [
      'Selalu beri tahu rencana pendakian kepada keluarga',
      'Bawa air minimal 2 liter per hari',
      'Jangan mendaki sendirian, minimal berdua',
      'Cek cuaca sebelum berangkat',
      'Bawa perlengkapan P3K lengkap',
      'Gunakan sepatu hiking yang sesuai',
      'Bawa senter dan baterai cadangan',
      'Siapkan makanan darurat',
      'Bawa whistle untuk sinyal darurat',
      'Download peta offline sebelum mendaki'
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    
    Alert.alert(
      '🛡️ Safety Tip',
      randomTip,
      [{ text: 'OK' }]
    );
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return COLORS.danger;
      case 'medium': return COLORS.warning;
      default: return COLORS.success;
    }
  };

  const getRiskIcon = (level) => {
    switch (level) {
      case 'high': return 'warning';
      case 'medium': return 'alert-circle';
      default: return 'checkmark-circle';
    }
  };

  const quickActions = [
    {
      title: 'Cek Cuaca',
      description: 'Simulasi kondisi cuaca terkini',
      icon: 'partly-sunny',
      color: COLORS.warning,
      action: checkWeather
    },
    {
      title: 'Emergency Kit',
      description: 'Daftar perlengkapan darurat',
      icon: 'medical',
      color: COLORS.danger,
      action: showEmergencyKit
    },
    {
      title: 'Kalkulator Kalori',
      description: 'Hitung kebutuhan energi',
      icon: 'calculator',
      color: COLORS.success,
      action: () => Alert.alert('Kalori', 'Durasi: 6 jam\nKalori: 1800 kcal\nAir: 3 liter')
    },
    {
      title: 'Estimasi Waktu',
      description: 'Perkiraan waktu tempuh',
      icon: 'time',
      color: COLORS.primary,
      action: () => Alert.alert('Waktu', 'Jarak: 8 km\nPemula: 4 jam\nMahir: 2.7 jam')
    },
    {
      title: 'Safety Tips',
      description: 'Tips keselamatan random',
      icon: 'shield-checkmark',
      color: COLORS.accent,
      action: showSafetyTips
    }
  ];

  const emergencyContacts = [
    { name: 'Basarnas', number: '115', icon: 'call', description: 'Search & Rescue' },
    { name: 'Polisi', number: '110', icon: 'shield', description: 'Keamanan' },
    { name: 'Pemadam', number: '113', icon: 'flame', description: 'Kebakaran' },
    { name: 'Ambulans', number: '118', icon: 'medical', description: 'Medis' }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Smart Assist</Text>
        <Text style={styles.subtitle}>Tools & Utilities Pendakian</Text>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.timeSection}>
          <Ionicons name="time" size={SIZES.iconLg} color={COLORS.primary} />
          <View style={styles.timeInfo}>
            <Text style={styles.timeText}>{currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</Text>
            <Text style={styles.dateText}>{currentTime.toLocaleDateString('id-ID')}</Text>
          </View>
        </View>
        
        <View style={styles.riskSection}>
          <View style={[styles.riskIndicator, { backgroundColor: getRiskColor(riskLevel) }]}>
            <Ionicons name={getRiskIcon(riskLevel)} size={SIZES.icon} color={COLORS.white} />
          </View>
          <Text style={styles.riskText}>Risk: {riskLevel.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ Quick Tools</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionCard, { borderLeftColor: action.color }]}
              onPress={action.action}
            >
              <Ionicons name={action.icon} size={SIZES.iconLg} color={action.color} />
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionDescription}>{action.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚨 Kontak Darurat</Text>
        <View style={styles.emergencyGrid}>
          {emergencyContacts.map((contact, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.emergencyCard}
              onPress={() => Alert.alert(
                `📞 ${contact.name}`,
                `Nomor: ${contact.number}\nLayanan: ${contact.description}`,
                [{ text: 'OK' }]
              )}
            >
              <Ionicons name={contact.icon} size={SIZES.iconLg} color={COLORS.danger} />
              <Text style={styles.emergencyName}>{contact.name}</Text>
              <Text style={styles.emergencyNumber}>{contact.number}</Text>
            </TouchableOpacity>
          ))}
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
  statusCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 3,
  },
  timeSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeInfo: {
    marginLeft: SIZES.sm,
  },
  timeText: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  dateText: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  riskSection: {
    alignItems: 'center',
  },
  riskIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xs,
  },
  riskText: {
    fontSize: SIZES.small,
    fontWeight: 'bold',
    color: COLORS.text,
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
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radius,
    borderLeftWidth: 4,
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
  emergencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emergencyCard: {
    width: '48%',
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
});