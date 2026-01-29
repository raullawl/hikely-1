import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';
import { useAuth } from '../context/WorkingAuthContext';
import MLEngine from '../utils/MLEngine';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { currentUser, logout } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [readinessScore, setReadinessScore] = useState(0);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    loadAIRecommendations();
    setGreeting(getGreeting());
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadAIRecommendations();
    });
    return unsubscribe;
  }, [navigation]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 17) return 'Selamat Siang';
    return 'Selamat Sore';
  };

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
      description: 'AI-powered gear recommendations',
      icon: 'checkmark-circle-outline',
      screen: 'Checklist',
      color: COLORS.success,
      gradient: ['#4CAF50', '#66BB6A']
    },
    {
      title: 'Smart Assist',
      description: 'Hiking tools & utilities',
      icon: 'bulb-outline',
      screen: 'SmartAssist',
      color: COLORS.warning,
      gradient: ['#FF9800', '#FFB74D']
    },
    {
      title: 'Safety & Etika',
      description: 'Safety guidelines & ethics',
      icon: 'shield-checkmark-outline',
      screen: 'Safety',
      color: COLORS.primary,
      gradient: ['#2E7D32', '#4CAF50']
    }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Header */}
      <View style={styles.heroHeader}>
        <View style={styles.headerTop}>
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>{greeting}! 👋</Text>
            <Text style={styles.userName}>{currentUser?.name || 'Pendaki'}</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={SIZES.icon} color={COLORS.white} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.logoSection}>
          <Text style={styles.logoEmoji}>🏔️</Text>
          <Text style={styles.logoText}>Hikely</Text>
          <Text style={styles.tagline}>Your Smart Hiking Companion</Text>
        </View>
      </View>

      {/* AI Dashboard Card */}
      <View style={styles.dashboardCard}>
        <View style={styles.dashboardHeader}>
          <Ionicons name="analytics" size={SIZES.icon} color={COLORS.primary} />
          <Text style={styles.dashboardTitle}>AI Analytics</Text>
        </View>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <View style={[styles.scoreCircle, { borderColor: getScoreColor(readinessScore) }]}>
              <Text style={[styles.scoreText, { color: getScoreColor(readinessScore) }]}>
                {readinessScore}%
              </Text>
            </View>
            <Text style={styles.statLabel}>Readiness</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>
                {MLEngine.userProfile?.experienceLevel?.toUpperCase() || 'BEGINNER'}
              </Text>
            </View>
            <Text style={styles.statLabel}>Level</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={styles.historyBadge}>
              <Text style={styles.historyText}>
                {MLEngine.userProfile?.hikingHistory?.length || 0}
              </Text>
            </View>
            <Text style={styles.statLabel}>Hikes</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.resetButton} onPress={resetAIData}>
          <Ionicons name="refresh" size={SIZES.iconSm} color={COLORS.danger} />
          <Text style={styles.resetText}>Reset AI Data</Text>
        </TouchableOpacity>
      </View>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <View style={styles.recommendationsCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="lightbulb" size={SIZES.icon} color={COLORS.warning} />
            <Text style={styles.cardTitle}>Personal Recommendations</Text>
          </View>
          
          {recommendations.slice(0, 2).map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <View style={styles.recIcon}>
                <Ionicons 
                  name={getRecommendationIcon(rec.type)} 
                  size={SIZES.iconSm} 
                  color={rec.priority === 'high' ? COLORS.danger : COLORS.primary} 
                />
              </View>
              <View style={styles.recContent}>
                <Text style={styles.recTitle}>{rec.title}</Text>
                <Text style={styles.recMessage}>{rec.message}</Text>
              </View>
              {rec.priority === 'high' && (
                <View style={styles.priorityDot} />
              )}
            </View>
          ))}
        </View>
      )}

      {/* Features Grid */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>🚀 Main Features</Text>
        
        {features.map((feature, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.featureCard, { borderLeftColor: feature.color }]}
            onPress={() => navigation.navigate(feature.screen)}
            activeOpacity={0.8}
          >
            <View style={styles.featureLeft}>
              <View style={[styles.featureIconContainer, { backgroundColor: feature.color + '20' }]}>
                <Ionicons name={feature.icon} size={SIZES.iconLg} color={feature.color} />
              </View>
              <View style={styles.featureInfo}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={SIZES.icon} color={COLORS.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Stats */}
      <View style={styles.quickStats}>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-done" size={SIZES.icon} color={COLORS.success} />
          <Text style={styles.statNumber}>{MLEngine.userProfile?.hikingHistory?.length || 0}</Text>
          <Text style={styles.statText}>Completed Hikes</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="trending-up" size={SIZES.icon} color={COLORS.primary} />
          <Text style={styles.statNumber}>{readinessScore}%</Text>
          <Text style={styles.statText}>Ready Score</Text>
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
  heroHeader: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: SIZES.xl,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.lg,
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: SIZES.body,
    color: COLORS.white,
    opacity: 0.9,
    fontFamily: 'System',
    fontWeight: '300',
  },
  userName: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: 'System',
    letterSpacing: 0.5,
  },
  logoutButton: {
    backgroundColor: COLORS.white + '20',
    padding: SIZES.sm,
    borderRadius: 25,
  },
  logoSection: {
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 48,
    marginBottom: SIZES.xs,
  },
  logoText: {
    fontSize: SIZES.h1,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: SIZES.xs,
    fontFamily: 'System',
    letterSpacing: 1,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: SIZES.caption,
    color: COLORS.white,
    opacity: 0.8,
    fontFamily: 'System',
    fontWeight: '300',
    fontStyle: 'italic',
    letterSpacing: 0.5,
  },
  dashboardCard: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    marginTop: -SIZES.lg,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  dashboardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  dashboardTitle: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.xs,
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SIZES.md,
  },
  statItem: {
    alignItems: 'center',
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xs,
  },
  scoreText: {
    fontSize: SIZES.body,
    fontWeight: '700',
    fontFamily: 'System',
  },
  levelBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.sm,
    paddingVertical: SIZES.xs,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.xs,
  },
  levelText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: '600',
    fontFamily: 'System',
    letterSpacing: 0.5,
  },
  historyBadge: {
    backgroundColor: COLORS.accent,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xs,
  },
  historyText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    fontWeight: '700',
    fontFamily: 'System',
  },
  statLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontFamily: 'System',
    fontWeight: '400',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.xs,
  },
  resetText: {
    fontSize: SIZES.small,
    color: COLORS.danger,
    marginLeft: SIZES.xs,
  },
  recommendationsCard: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  cardTitle: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.xs,
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  recIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.sm,
  },
  recContent: {
    flex: 1,
  },
  recTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.xs,
    fontFamily: 'System',
  },
  recMessage: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.danger,
  },
  featuresSection: {
    padding: SIZES.md,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.md,
    fontFamily: 'System',
    letterSpacing: 0.5,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.radiusLg,
    borderLeftWidth: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  featureLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  featureIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  featureInfo: {
    flex: 1,
  },
  featureTitle: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.xs,
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  featureDescription: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    fontFamily: 'System',
    fontWeight: '400',
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginHorizontal: SIZES.xs,
    borderRadius: SIZES.radiusLg,
    alignItems: 'center',
    elevation: 3,
  },
  statNumber: {
    fontSize: SIZES.h2,
    fontWeight: '800',
    color: COLORS.text,
    marginVertical: SIZES.xs,
    fontFamily: 'System',
  },
  statText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontFamily: 'System',
    fontWeight: '400',
  },
});