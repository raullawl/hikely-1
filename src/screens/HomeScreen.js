import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';
import { useAuth } from '../context/WorkingAuthContext';
import MLEngine from '../utils/MLEngine';

export default function HomeScreen({ navigation }) {
  const { currentUser, logout } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [readinessScore, setReadinessScore] = useState(0);

  useEffect(() => {
    loadAIRecommendations();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadAIRecommendations();
    });
    return unsubscribe;
  }, [navigation]);

  const loadAIRecommendations = async () => {
    await MLEngine.loadUserProfile();
    const recs = MLEngine.generateHomeRecommendations();
    setRecommendations(recs);
    
    const score = calculateReadinessScore();
    setReadinessScore(score);
  };

  const calculateReadinessScore = () => {
    let score = 50;
    if (MLEngine.userProfile.experienceLevel === 'advanced') score += 30;
    else if (MLEngine.userProfile.experienceLevel === 'intermediate') score += 15;
    
    const historyCount = MLEngine.userProfile.hikingHistory.length;
    score += Math.min(historyCount * 2, 20);
    return Math.min(score, 100);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return COLORS.success;
    if (score >= 60) return COLORS.warning;
    return COLORS.danger;
  };

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'safety': return 'shield-checkmark-outline';
      case 'equipment': return 'backpack-outline';
      case 'reminder': return 'alarm-outline';
      default: return 'information-circle-outline';
    }
  };

  const resetAIData = async () => {
    MLEngine.userProfile.hikingHistory = [];
    MLEngine.userProfile.experienceLevel = 'beginner';
    MLEngine.userProfile.frequentItems = {};
    await MLEngine.saveUserProfile();
    
    await loadAIRecommendations();
    console.log('AI data reset to beginner');
  };

  const features = [
    {
      title: 'Smart Checklist',
      description: 'Daftar perlengkapan otomatis',
      icon: 'checkmark-circle-outline',
      screen: 'Checklist'
    },
    {
      title: 'Smart Assist',
      description: 'Pengingat keselamatan',
      icon: 'bulb-outline',
      screen: 'SmartAssist'
    },
    {
      title: 'Safety & Etika',
      description: 'Panduan keselamatan',
      icon: 'shield-checkmark-outline',
      screen: 'Safety'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.logo}>🏔️ Hikely</Text>
            <Text style={styles.subtitle}>Selamat datang, {currentUser?.name || 'Pendaki'}!</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={SIZES.icon} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>
          Selamat datang di Hikely! Aplikasi pendamping pendakian yang membantu Anda mempersiapkan petualangan dengan aman dan bertanggung jawab.
        </Text>
      </View>

      <View style={styles.aiSection}>
        <Text style={styles.sectionTitle}>AI Analisis Kesiapan</Text>
        <View style={styles.readinessCard}>
          <View style={styles.scoreContainer}>
            <Text style={[styles.scoreText, { color: getScoreColor(readinessScore) }]}>
              {readinessScore}%
            </Text>
            <Text style={styles.scoreLabel}>Tingkat Kesiapan</Text>
          </View>
          <View style={styles.scoreDetails}>
            <Text style={styles.experienceText}>
              Level: {MLEngine.userProfile?.experienceLevel?.toUpperCase() || 'BEGINNER'}
            </Text>
            <Text style={styles.historyText}>
              Riwayat: {MLEngine.userProfile?.hikingHistory?.length || 0} pendakian
            </Text>
            <TouchableOpacity 
              style={styles.resetButton}
              onPress={resetAIData}
            >
              <Text style={styles.resetText}>🔄 Reset AI</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {recommendations.length > 0 && (
        <View style={styles.recommendationsSection}>
          <Text style={styles.sectionTitle}>Rekomendasi Personal</Text>
          {recommendations.slice(0, 3).map((rec, index) => (
            <View key={index} style={styles.recommendationCard}>
              <Ionicons 
                name={getRecommendationIcon(rec.type)} 
                size={SIZES.icon} 
                color={rec.priority === 'high' ? COLORS.danger : COLORS.primary} 
              />
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>{rec.title}</Text>
                <Text style={styles.recommendationMessage}>{rec.message}</Text>
              </View>
              {rec.priority === 'high' && (
                <View style={styles.priorityBadge}>
                  <Text style={styles.priorityText}>!</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      <View style={styles.features}>
        <Text style={styles.sectionTitle}>Fitur Utama</Text>
        {features.map((feature, index) => (
          <TouchableOpacity
            key={index}
            style={styles.featureCard}
            onPress={() => navigation.navigate(feature.screen)}
          >
            <Ionicons name={feature.icon} size={SIZES.iconLg} color={COLORS.primary} />
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={SIZES.icon} color={COLORS.textSecondary} />
          </TouchableOpacity>
        ))}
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
    paddingVertical: SIZES.xl,
    backgroundColor: COLORS.primary,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
  },
  logoutButton: {
    padding: SIZES.xs,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.white + '20',
  },
  logo: {
    fontSize: SIZES.h1,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.xs,
  },
  subtitle: {
    fontSize: SIZES.body,
    color: COLORS.white,
    opacity: 0.9,
  },
  welcome: {
    padding: SIZES.md,
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    borderRadius: SIZES.radius,
  },
  welcomeText: {
    fontSize: SIZES.body,
    color: COLORS.text,
    lineHeight: 24,
    textAlign: 'center',
  },
  features: {
    padding: SIZES.md,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radius,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featureContent: {
    flex: 1,
    marginLeft: SIZES.md,
  },
  featureTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  featureDescription: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  aiSection: {
    padding: SIZES.md,
  },
  readinessCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 3,
    alignItems: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  scoreText: {
    fontSize: SIZES.h1,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  scoreDetails: {
    flex: 1,
  },
  experienceText: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  historyText: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  recommendationsSection: {
    padding: SIZES.md,
  },
  recommendationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radius,
    elevation: 2,
  },
  recommendationContent: {
    flex: 1,
    marginLeft: SIZES.sm,
  },
  recommendationTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  recommendationMessage: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  priorityBadge: {
    backgroundColor: COLORS.danger,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityText: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: SIZES.xs,
  },
  resetText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: 'bold',
  },
});