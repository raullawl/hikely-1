import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';
import MLEngine from '../utils/MLEngine';

export default function SmartAssistScreen() {
  const [currentTip, setCurrentTip] = useState(0);
  const [contextualTips, setContextualTips] = useState([]);
  const [weatherCondition, setWeatherCondition] = useState('cerah');
  const [timeOfDay, setTimeOfDay] = useState('siang');
  const [fadeAnim] = useState(new Animated.Value(1));
  const [aiInsights, setAiInsights] = useState([]);
  const [quickActions, setQuickActions] = useState([]);
  const [riskLevel, setRiskLevel] = useState('low');

  useEffect(() => {
    loadAIData();
    updateTimeAndWeather();
    generateQuickActions();
    const interval = setInterval(() => {
      animateAndChangeTip();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const loadAIData = async () => {
    await MLEngine.loadUserProfile();
    generateContextualTips();
    generateAIInsights();
    calculateRiskLevel();
  };

  const calculateRiskLevel = () => {
    const profile = MLEngine.userProfile;
    let risk = 'low';
    
    if (profile.experienceLevel === 'beginner') risk = 'medium';
    if (weatherCondition === 'hujan' || timeOfDay === 'malam') risk = 'high';
    if (profile.experienceLevel === 'beginner' && (weatherCondition === 'hujan' || timeOfDay === 'malam')) risk = 'critical';
    
    setRiskLevel(risk);
  };

  const generateQuickActions = () => {
    const actions = [
      {
        title: 'Cek Cuaca Real-time',
        description: 'Simulasi cek kondisi cuaca terkini',
        icon: 'partly-sunny',
        color: COLORS.warning,
        action: () => checkWeather()
      },
      {
        title: 'Emergency Checklist',
        description: 'Daftar darurat untuk situasi bahaya',
        icon: 'medical',
        color: COLORS.danger,
        action: () => showEmergencyChecklist()
      },
      {
        title: 'Kalkulator Kalori',
        description: 'Hitung kebutuhan kalori untuk pendakian',
        icon: 'calculator',
        color: COLORS.success,
        action: () => calculateCalories()
      },
      {
        title: 'Estimasi Waktu',
        description: 'Perkiraan waktu tempuh berdasarkan level',
        icon: 'time',
        color: COLORS.primary,
        action: () => estimateTime()
      }
    ];
    setQuickActions(actions);
  };

  const checkWeather = () => {
    const conditions = ['cerah', 'berawan', 'hujan ringan', 'hujan deras', 'berkabut'];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    const temp = Math.floor(Math.random() * 15) + 15; // 15-30°C
    
    Alert.alert(
      '🌤️ Kondisi Cuaca Terkini',
      `Kondisi: ${randomCondition}\nSuhu: ${temp}°C\nKelembaban: ${Math.floor(Math.random() * 40) + 60}%\n\n${getWeatherAdvice(randomCondition)}`,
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

  const showEmergencyChecklist = () => {
    Alert.alert(
      '🚨 Emergency Checklist',
      '✅ Whistle (peluit darurat)\n✅ Emergency blanket\n✅ First aid kit\n✅ Headlamp + baterai cadangan\n✅ Air minum extra\n✅ Makanan darurat\n✅ Powerbank\n✅ Nomor kontak darurat\n\n📱 Simpan lokasi GPS terakhir!',
      [{ text: 'Simpan ke Checklist', onPress: () => Alert.alert('Info', 'Fitur akan segera tersedia!') }]
    );
  };

  const calculateCalories = () => {
    const profile = MLEngine.userProfile;
    let baseCalories = 2000;
    
    if (profile.experienceLevel === 'advanced') baseCalories = 2500;
    else if (profile.experienceLevel === 'intermediate') baseCalories = 2200;
    
    const duration = Math.floor(Math.random() * 8) + 4; // 4-12 jam
    const totalCalories = Math.floor(baseCalories * (duration / 8));
    
    Alert.alert(
      '🔥 Kebutuhan Kalori',
      `Estimasi pendakian: ${duration} jam\nKebutuhan kalori: ${totalCalories} kcal\n\n📋 Rekomendasi makanan:\n• Trail mix: 500 kcal\n• Energy bar: 300 kcal\n• Buah kering: 200 kcal\n• Coklat: 400 kcal`,
      [{ text: 'OK' }]
    );
  };

  const estimateTime = () => {
    const profile = MLEngine.userProfile;
    let speed = 2; // km/jam
    
    if (profile.experienceLevel === 'advanced') speed = 3;
    else if (profile.experienceLevel === 'intermediate') speed = 2.5;
    
    const distance = Math.floor(Math.random() * 10) + 5; // 5-15 km
    const time = Math.round((distance / speed) * 10) / 10;
    
    Alert.alert(
      '⏱️ Estimasi Waktu Tempuh',
      `Jarak: ${distance} km\nKecepatan rata-rata: ${speed} km/jam\nWaktu tempuh: ${time} jam\n\n💡 Tips:\n• Tambah 30% untuk istirahat\n• Mulai lebih awal jika pemula\n• Siapkan waktu extra untuk cuaca buruk`,
      [{ text: 'OK' }]
    );
  };

  const updateTimeAndWeather = () => {
    const hour = new Date().getHours();
    setTimeOfDay(hour >= 18 || hour <= 6 ? 'malam' : 'siang');
    // Simulasi kondisi cuaca berdasarkan preferensi user
    setWeatherCondition(MLEngine.userProfile?.commonWeather || 'cerah');
  };

  const generateContextualTips = () => {
    const tips = [];
    const profile = MLEngine.userProfile;
    const history = profile.hikingHistory || [];
    
    // Tips berdasarkan pengalaman dan kondisi aktual
    if (profile.experienceLevel === 'beginner') {
      tips.push({
        category: 'safety',
        message: 'Sebagai pemula, mulai dengan jalur pendek (2-4 jam) dan selalu beri tahu rencana kepada keluarga',
        relevance: 0.9
      });
    }
    
    // Tips berdasarkan cuaca real-time
    if (weatherCondition === 'hujan') {
      tips.push({
        category: 'weather',
        message: 'Cuaca hujan: Gunakan sepatu dengan grip baik, hindari jalur berbatu licin, bawa plastik untuk elektronik',
        relevance: 0.95
      });
    }
    
    // Tips berdasarkan waktu
    if (timeOfDay === 'malam') {
      tips.push({
        category: 'night',
        message: 'Pendakian malam: Bawa 2 sumber cahaya, pakaian berlapis, dan jangan mendaki sendirian',
        relevance: 0.9
      });
    }
    
    // Tips berdasarkan pola kegagalan
    const recentFailures = history.slice(-3).filter(h => h.completionRate < 0.8);
    if (recentFailures.length > 1) {
      tips.push({
        category: 'preparation',
        message: 'Persiapan kurang optimal terdeteksi. Buat checklist malam sebelumnya dan cek 2x sebelum berangkat',
        relevance: 0.85
      });
    }
    
    // Tips berdasarkan level dan kondisi
    if (profile.experienceLevel === 'intermediate' && weatherCondition === 'dingin') {
      tips.push({
        category: 'advanced',
        message: 'Cuaca dingin + level menengah: Bawa layer base, hindari cotton, siapkan makanan berkalori tinggi',
        relevance: 0.8
      });
    }
    
    // Default tips jika tidak ada kondisi khusus
    if (tips.length === 0) {
      tips.push(
        {
          category: 'hydration',
          message: 'Minum air 200ml setiap 15-20 menit saat mendaki, jangan tunggu sampai haus',
          relevance: 0.7
        },
        {
          category: 'pace',
          message: 'Jaga ritme napas: 2 langkah hirup, 2 langkah hembuskan. Istirahat 5 menit setiap 30 menit',
          relevance: 0.75
        }
      );
    }
    
    setContextualTips(tips.sort((a, b) => b.relevance - a.relevance));
  };

  const generateAIInsights = () => {
    const insights = [];
    const profile = MLEngine.userProfile;
    const history = profile.hikingHistory || [];
    
    // Analisis pola kegagalan/masalah
    const lowCompletionSessions = history.filter(h => h.completionRate < 0.7);
    if (lowCompletionSessions.length > 2) {
      insights.push({
        type: 'warning',
        title: '⚠️ Peringatan Persiapan',
        message: `Anda sering melewatkan ${Math.round((1 - (lowCompletionSessions.reduce((sum, h) => sum + h.completionRate, 0) / lowCompletionSessions.length)) * 100)}% perlengkapan. Periksa checklist lebih teliti!`,
        icon: 'warning',
        color: COLORS.warning,
        actionable: true
      });
    }
    
    // Rekomendasi upgrade level
    if (profile.experienceLevel === 'beginner' && history.length >= 3) {
      insights.push({
        type: 'upgrade',
        title: '🎯 Siap Naik Level!',
        message: 'Coba pendakian tingkat sedang. Anda sudah cukup berpengalaman dengan 3+ pendakian ringan.',
        icon: 'trending-up',
        color: COLORS.success,
        actionable: true
      });
    }
    
    // Analisis cuaca berbahaya
    const rainyHikes = history.filter(h => h.weather === 'hujan');
    if (rainyHikes.length > 0 && weatherCondition === 'hujan') {
      insights.push({
        type: 'safety',
        title: '🌧️ Alert Cuaca Hujan',
        message: 'Cuaca hujan terdeteksi! Pastikan jas hujan, sepatu anti slip, dan jalur yang aman.',
        icon: 'umbrella',
        color: COLORS.danger,
        actionable: true
      });
    }
    
    // Item yang sering terlupa tapi penting
    const forgottenEssentials = ['Power bank', 'Obat-obatan', 'Senter cadangan'];
    const userItems = Object.keys(profile.frequentItems || {});
    const missingEssentials = forgottenEssentials.filter(item => !userItems.includes(item));
    
    if (missingEssentials.length > 0) {
      insights.push({
        type: 'reminder',
        title: '📋 Item Penting Terlewat',
        message: `Jangan lupa: ${missingEssentials.slice(0, 2).join(', ')}. Item ini sering terlupa tapi sangat penting!`,
        icon: 'clipboard',
        color: COLORS.primary,
        actionable: true
      });
    }
    
    // Rekomendasi berdasarkan waktu
    if (timeOfDay === 'malam') {
      insights.push({
        type: 'time',
        title: '🌙 Persiapan Malam',
        message: 'Pendakian malam memerlukan persiapan ekstra: headlamp, baterai cadangan, pakaian hangat.',
        icon: 'moon',
        color: COLORS.secondary,
        actionable: true
      });
    }
    
    // Jika tidak ada insight, berikan tips umum
    if (insights.length === 0) {
      insights.push({
        type: 'general',
        title: '💪 Tips Hari Ini',
        message: 'Lakukan pemanasan 10 menit sebelum mendaki dan bawa air minimal 2 liter per hari.',
        icon: 'fitness',
        color: COLORS.accent,
        actionable: false
      });
    }
    
    setAiInsights(insights);
  };

  const animateAndChangeTip = () => {
    if (contextualTips.length === 0) return;
    
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.3,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
    
    setCurrentTip(prev => (prev + 1) % contextualTips.length);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'safety': return COLORS.warning;
      case 'environment': return COLORS.success;
      case 'ethics': return COLORS.primary;
      default: return COLORS.textSecondary;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'safety': return 'Keselamatan';
      case 'environment': return 'Lingkungan';
      case 'ethics': return 'Etika';
      default: return '';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Smart Assist</Text>
        <Text style={styles.subtitle}>Pengingat & Tips Pendakian</Text>
      </View>

      <View style={styles.aiDashboard}>
        <Text style={styles.sectionTitle}>🤖 AI Dashboard</Text>
        <View style={styles.conditionsRow}>
          <View style={styles.conditionCard}>
            <Ionicons name="time-outline" size={SIZES.icon} color={COLORS.primary} />
            <Text style={styles.conditionText}>{timeOfDay === 'malam' ? '🌙 Malam' : '☀️ Siang'}</Text>
          </View>
          <View style={styles.conditionCard}>
            <Ionicons name="partly-sunny-outline" size={SIZES.icon} color={COLORS.primary} />
            <Text style={styles.conditionText}>
              {weatherCondition === 'cerah' ? '☀️ Cerah' : 
               weatherCondition === 'hujan' ? '🌧️ Hujan' : '❄️ Dingin'}
            </Text>
          </View>
          <View style={styles.conditionCard}>
            <Ionicons name="person-outline" size={SIZES.icon} color={COLORS.primary} />
            <Text style={styles.conditionText}>
              {MLEngine.userProfile?.experienceLevel?.toUpperCase() || 'BEGINNER'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.riskAlert}>
        <View style={[styles.riskIndicator, { backgroundColor: getRiskColor(riskLevel) }]}>
          <Ionicons name={getRiskIcon(riskLevel)} size={SIZES.icon} color={COLORS.white} />
        </View>
        <View style={styles.riskContent}>
          <Text style={styles.riskTitle}>Risk Level: {riskLevel.toUpperCase()}</Text>
          <Text style={styles.riskMessage}>{getRiskMessage(riskLevel)}</Text>
        </View>
      </View>

      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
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

      {contextualTips.length > 0 && (
        <Animated.View style={[styles.currentTip, { opacity: fadeAnim }]}>
          <View style={styles.tipHeader}>
            <View style={styles.aiIndicator}>
              <Text style={styles.aiText}>AI</Text>
            </View>
            <Text style={styles.tipTitle}>{contextualTips[currentTip]?.category?.toUpperCase()}</Text>
            <View style={styles.relevanceScore}>
              <Text style={styles.relevanceText}>
                {Math.round((contextualTips[currentTip]?.relevance || 0) * 100)}%
              </Text>
            </View>
          </View>
          <Text style={styles.tipMessage}>{contextualTips[currentTip]?.message}</Text>
          
          <View style={styles.tipIndicator}>
            {contextualTips.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === currentTip && styles.activeIndicator
                ]}
              />
            ))}
          </View>
        </Animated.View>
      )}

      {aiInsights.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 AI Insights</Text>
          {aiInsights.map((insight, index) => (
            <View key={index} style={styles.insightCard}>
              <View style={[styles.insightIcon, { backgroundColor: insight.color + '20' }]}>
                <Ionicons name={insight.icon} size={SIZES.icon} color={insight.color} />
              </View>
              <View style={styles.insightContent}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightMessage}>{insight.message}</Text>
                {insight.actionable && (
                  <View style={styles.actionBadge}>
                    <Text style={styles.actionText}>ACTION REQUIRED</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚨 Kontak Darurat</Text>
        <View style={styles.emergencyGrid}>
          <TouchableOpacity style={styles.emergencyCard}>
            <Ionicons name="call" size={SIZES.iconLg} color={COLORS.danger} />
            <Text style={styles.emergencyName}>Basarnas</Text>
            <Text style={styles.emergencyNumber}>115</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.emergencyCard}>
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
  aiDashboard: {
    padding: SIZES.md,
  },
  conditionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  conditionCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SIZES.sm,
    marginHorizontal: 4,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    elevation: 2,
  },
  conditionText: {
    fontSize: SIZES.small,
    color: COLORS.text,
    marginTop: SIZES.xs,
    fontWeight: 'bold',
  },
  aiIndicator: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  aiText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: 'bold',
  },
  relevanceScore: {
    backgroundColor: COLORS.success,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  relevanceText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: 'bold',
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radiusLg,
    elevation: 3,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  insightMessage: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  emergencyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  emergencyCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginHorizontal: 4,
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
  actionBadge: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: SIZES.xs,
  },
  actionText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: 'bold',
  },
  currentTip: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  tipInfo: {
    flex: 1,
    marginLeft: SIZES.sm,
  },
  tipTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SIZES.sm,
    paddingVertical: SIZES.xs,
    borderRadius: SIZES.radius,
  },
  typeText: {
    fontSize: SIZES.small,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  tipMessage: {
    fontSize: SIZES.body,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SIZES.md,
  },
  tipIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.textSecondary,
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: COLORS.primary,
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
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radius,
    elevation: 2,
  },
  tipContent: {
    flex: 1,
    marginLeft: SIZES.sm,
  },
  cardTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  cardMessage: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  smallBadge: {
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  smallBadgeText: {
    fontSize: SIZES.small,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radius,
    elevation: 2,
  },
  contactInfo: {
    marginLeft: SIZES.sm,
  },
  contactName: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  contactNumber: {
    fontSize: SIZES.h4,
    color: COLORS.danger,
    fontWeight: 'bold',
  },
});