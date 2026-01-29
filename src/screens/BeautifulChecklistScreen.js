import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';
import MLEngine from '../utils/MLEngine';

const { width } = Dimensions.get('window');

export default function ChecklistScreen() {
  const [selections, setSelections] = useState({
    level: '',
    duration: '',
    weather: ''
  });
  const [checklist, setChecklist] = useState([]);
  const [checkedItems, setCheckedItems] = useState({});
  const [mlRecommendations, setMlRecommendations] = useState([]);

  useEffect(() => {
    loadMLEngine();
  }, []);

  const loadMLEngine = async () => {
    await MLEngine.loadUserProfile();
  };

  const generateChecklist = async () => {
    // Reset checklist dan checked items dulu
    setChecklist([]);
    setCheckedItems({});
    setMlRecommendations([]);
    
    const smartChecklist = MLEngine.generateSmartChecklist(
      selections.level,
      selections.duration, 
      selections.weather
    );
    
    setChecklist(smartChecklist);
    
    // Generate ML recommendations
    const recs = MLEngine.generateContextualTips({
      level: selections.level,
      weather: selections.weather,
      timeOfDay: new Date().getHours() > 18 ? 'malam' : 'siang'
    });
    setMlRecommendations(recs.slice(0, 2));
  };

  const toggleCheck = (index) => {
    setCheckedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const resetChecklist = async () => {
    // Simpan session hanya sekali jika ada data yang valid
    const hasValidData = Object.keys(checkedItems).length > 0 && 
                        checklist.length > 0 && 
                        selections.level && 
                        selections.duration && 
                        selections.weather;
    
    if (hasValidData) {
      const checkedItemNames = checklist
        .filter((_, index) => checkedItems[index])
        .map(item => item.name);
      
      if (checkedItemNames.length > 0) {
        const sessionData = {
          level: selections.level,
          duration: selections.duration,
          weather: selections.weather,
          checkedItems: checkedItemNames,
          totalItems: checklist.length,
          completionRate: checkedItemNames.length / checklist.length,
          timestamp: new Date().toISOString()
        };
        
        await MLEngine.recordHikingSession(sessionData);
        console.log('Session saved:', sessionData);
      }
    }
    
    // Reset UI
    setCheckedItems({});
    setChecklist([]);
    setSelections({ level: '', duration: '', weather: '' });
    setMlRecommendations([]);
    
    console.log('Checklist reset complete');
  };

  const getCompletionPercentage = () => {
    if (checklist.length === 0) return 0;
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    return Math.round((checkedCount / checklist.length) * 100);
  };

  const levelOptions = [
    { value: 'ringan', label: 'Ringan', icon: 'leaf-outline', color: COLORS.success },
    { value: 'sedang', label: 'Sedang', icon: 'trail-sign-outline', color: COLORS.warning },
    { value: 'berat', label: 'Berat', icon: 'mountain-outline', color: COLORS.danger }
  ];

  const durationOptions = [
    { value: '1 hari', label: '1 Hari', icon: 'sunny-outline', color: COLORS.primary },
    { value: '>1 hari', label: 'Multi-Hari', icon: 'moon-outline', color: COLORS.secondary }
  ];

  const weatherOptions = [
    { value: 'cerah', label: 'Cerah', icon: 'sunny', color: COLORS.warning },
    { value: 'dingin', label: 'Dingin', icon: 'snow-outline', color: COLORS.primary },
    { value: 'hujan', label: 'Hujan', icon: 'rainy', color: COLORS.accent }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Header */}
      <View style={styles.heroHeader}>
        <View style={styles.headerContent}>
          <Ionicons name="checkmark-circle" size={SIZES.iconLg} color={COLORS.white} />
          <View style={styles.headerText}>
            <Text style={styles.title}>Smart Checklist</Text>
            <Text style={styles.subtitle}>AI-Powered Gear Recommendations</Text>
          </View>
        </View>
      </View>

      {/* Selection Cards */}
      <View style={styles.selectionSection}>
        <Text style={styles.sectionTitle}>🎯 Pilih Kondisi Pendakian</Text>
        
        {/* Level Selection */}
        <View style={styles.optionGroup}>
          <Text style={styles.optionGroupTitle}>Tingkat Kesulitan</Text>
          <View style={styles.optionsRow}>
            {levelOptions.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionCard,
                  { borderColor: option.color },
                  selections.level === option.value && [styles.selectedCard, { backgroundColor: option.color + '20' }]
                ]}
                onPress={() => {
                  setSelections(prev => ({ ...prev, level: option.value }));
                  if (checklist.length > 0) {
                    setChecklist([]);
                    setCheckedItems({});
                  }
                }}
              >
                <Ionicons name={option.icon} size={SIZES.icon} color={option.color} />
                <Text style={[styles.optionText, selections.level === option.value && { color: option.color, fontWeight: '600' }]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Duration Selection */}
        <View style={styles.optionGroup}>
          <Text style={styles.optionGroupTitle}>Durasi Pendakian</Text>
          <View style={styles.optionsRow}>
            {durationOptions.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionCard,
                  { borderColor: option.color },
                  selections.duration === option.value && [styles.selectedCard, { backgroundColor: option.color + '20' }]
                ]}
                onPress={() => {
                  setSelections(prev => ({ ...prev, duration: option.value }));
                  if (checklist.length > 0) {
                    setChecklist([]);
                    setCheckedItems({});
                  }
                }}
              >
                <Ionicons name={option.icon} size={SIZES.icon} color={option.color} />
                <Text style={[styles.optionText, selections.duration === option.value && { color: option.color, fontWeight: '600' }]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Weather Selection */}
        <View style={styles.optionGroup}>
          <Text style={styles.optionGroupTitle}>Kondisi Cuaca</Text>
          <View style={styles.optionsRow}>
            {weatherOptions.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionCard,
                  { borderColor: option.color },
                  selections.weather === option.value && [styles.selectedCard, { backgroundColor: option.color + '20' }]
                ]}
                onPress={() => {
                  setSelections(prev => ({ ...prev, weather: option.value }));
                  if (checklist.length > 0) {
                    setChecklist([]);
                    setCheckedItems({});
                  }
                }}
              >
                <Ionicons name={option.icon} size={SIZES.icon} color={option.color} />
                <Text style={[styles.optionText, selections.weather === option.value && { color: option.color, fontWeight: '600' }]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Generate Button */}
      <View style={styles.buttonSection}>
        <TouchableOpacity 
          style={[
            styles.generateButton,
            (!selections.level || !selections.duration || !selections.weather) && styles.disabledButton
          ]} 
          onPress={generateChecklist}
          disabled={!selections.level || !selections.duration || !selections.weather}
        >
          <Ionicons name="sparkles" size={SIZES.icon} color={COLORS.white} />
          <Text style={styles.generateButtonText}>Generate AI Checklist</Text>
        </TouchableOpacity>
      </View>

      {/* Checklist Results */}
      {checklist.length > 0 && (
        <>
          {/* Progress Card */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>📋 Your Checklist</Text>
              <View style={styles.progressBadge}>
                <Text style={styles.progressText}>{getCompletionPercentage()}%</Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${getCompletionPercentage()}%` }]} />
            </View>
            <Text style={styles.progressSubtitle}>
              {Object.values(checkedItems).filter(Boolean).length} of {checklist.length} items packed
            </Text>
          </View>

          {/* AI Tips */}
          {mlRecommendations.length > 0 && (
            <View style={styles.tipsCard}>
              <View style={styles.tipsHeader}>
                <Ionicons name="bulb" size={SIZES.icon} color={COLORS.warning} />
                <Text style={styles.tipsTitle}>💡 AI Tips</Text>
              </View>
              {mlRecommendations.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <View style={styles.tipDot} />
                  <Text style={styles.tipText}>{tip.message}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Checklist Items */}
          <View style={styles.checklistCard}>
            {checklist.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.checklistItem,
                  item.recommended && styles.recommendedItem,
                  checkedItems[index] && styles.checkedItem
                ]}
                onPress={() => toggleCheck(index)}
              >
                <View style={styles.itemLeft}>
                  <View style={[
                    styles.checkbox,
                    checkedItems[index] && styles.checkedBox
                  ]}>
                    {checkedItems[index] && (
                      <Ionicons name="checkmark" size={SIZES.iconSm} color={COLORS.white} />
                    )}
                  </View>
                  <Text style={[
                    styles.itemText,
                    checkedItems[index] && styles.checkedText
                  ]}>
                    {item.name}
                  </Text>
                </View>
                
                <View style={styles.itemRight}>
                  {item.essential && (
                    <View style={styles.essentialBadge}>
                      <Text style={styles.essentialText}>Essential</Text>
                    </View>
                  )}
                  {item.recommended && (
                    <View style={styles.aiBadge}>
                      <Text style={styles.aiText}>AI</Text>
                    </View>
                  )}
                  {item.frequency > 0 && (
                    <Text style={styles.frequencyText}>{item.frequency}x</Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Complete Button */}
          <View style={styles.buttonSection}>
            <TouchableOpacity style={styles.completeButton} onPress={resetChecklist}>
              <Ionicons name="checkmark-done" size={SIZES.icon} color={COLORS.white} />
              <Text style={styles.completeButtonText}>✅ Complete & Save to AI</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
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
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: 'System',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: SIZES.caption,
    color: COLORS.white,
    opacity: 0.9,
    fontFamily: 'System',
    fontWeight: '300',
    fontStyle: 'italic',
  },
  selectionSection: {
    padding: SIZES.md,
    marginTop: SIZES.md,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.lg,
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  optionGroup: {
    marginBottom: SIZES.lg,
  },
  optionGroupTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.sm,
    fontFamily: 'System',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  optionCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginHorizontal: 4,
    borderRadius: SIZES.radiusLg,
    borderWidth: 2,
    alignItems: 'center',
    elevation: 2,
  },
  selectedCard: {
    elevation: 6,
    transform: [{ scale: 1.02 }],
  },
  optionText: {
    fontSize: SIZES.caption,
    color: COLORS.text,
    marginTop: SIZES.xs,
    fontFamily: 'System',
    textAlign: 'center',
  },
  buttonSection: {
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.md,
  },
  generateButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  disabledButton: {
    backgroundColor: COLORS.textSecondary,
    elevation: 0,
  },
  generateButtonText: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    fontWeight: '600',
    marginLeft: SIZES.xs,
    fontFamily: 'System',
  },
  progressCard: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 4,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  progressTitle: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.text,
    fontFamily: 'System',
  },
  progressBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: SIZES.sm,
    paddingVertical: SIZES.xs,
    borderRadius: SIZES.radius,
  },
  progressText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: '600',
    fontFamily: 'System',
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.light,
    borderRadius: 4,
    marginBottom: SIZES.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.success,
    borderRadius: 4,
  },
  progressSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontFamily: 'System',
  },
  tipsCard: {
    backgroundColor: COLORS.warning + '10',
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  tipsTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.xs,
    fontFamily: 'System',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.xs,
  },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.warning,
    marginTop: 8,
    marginRight: SIZES.sm,
  },
  tipText: {
    flex: 1,
    fontSize: SIZES.caption,
    color: COLORS.text,
    lineHeight: 18,
    fontFamily: 'System',
  },
  checklistCard: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    borderRadius: SIZES.radiusLg,
    elevation: 4,
    overflow: 'hidden',
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  recommendedItem: {
    backgroundColor: COLORS.accent + '05',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
  },
  checkedItem: {
    backgroundColor: COLORS.success + '05',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    marginRight: SIZES.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedBox: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  itemText: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
    fontFamily: 'System',
  },
  checkedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  essentialBadge: {
    backgroundColor: COLORS.warning,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: SIZES.xs,
  },
  essentialText: {
    fontSize: SIZES.small,
    color: COLORS.white,
    fontWeight: '600',
    fontFamily: 'System',
  },
  aiBadge: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: SIZES.xs,
  },
  aiText: {
    fontSize: SIZES.small,
    color: COLORS.white,
    fontWeight: '600',
    fontFamily: 'System',
  },
  frequencyText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: SIZES.xs,
    fontFamily: 'System',
  },
  completeButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.success,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  completeButtonText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    fontWeight: '600',
    marginLeft: SIZES.xs,
    fontFamily: 'System',
  },
});