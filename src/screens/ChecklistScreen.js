import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';
import MLEngine from '../utils/MLEngine';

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

  const saveSession = async () => {
    if (Object.keys(checkedItems).length === 0 || checklist.length === 0) {
      console.log('No items to save');
      return;
    }
    
    const checkedItemNames = checklist
      .filter((_, index) => checkedItems[index])
      .map(item => item.name);
    
    if (checkedItemNames.length > 0 && selections.level && selections.duration && selections.weather) {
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
      console.log('Session saved successfully:', sessionData);
      return true;
    } else {
      console.log('Incomplete session data, not saving');
      return false;
    }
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

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Smart Checklist</Text>
        <Text style={styles.subtitle}>Pilih kondisi pendakian Anda</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tingkat Pendakian</Text>
        {['ringan', 'sedang', 'berat'].map(level => (
          <TouchableOpacity
            key={level}
            style={[styles.option, selections.level === level && styles.selectedOption]}
            onPress={() => {
              setSelections(prev => ({ ...prev, level }));
              // Reset checklist jika sudah ada
              if (checklist.length > 0) {
                setChecklist([]);
                setCheckedItems({});
              }
            }}
          >
            <Text style={[styles.optionText, selections.level === level && styles.selectedText]}>
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Durasi Pendakian</Text>
        {['1 hari', '>1 hari'].map(duration => (
          <TouchableOpacity
            key={duration}
            style={[styles.option, selections.duration === duration && styles.selectedOption]}
            onPress={() => {
              setSelections(prev => ({ ...prev, duration }));
              // Reset checklist jika sudah ada
              if (checklist.length > 0) {
                setChecklist([]);
                setCheckedItems({});
              }
            }}
          >
            <Text style={[styles.optionText, selections.duration === duration && styles.selectedText]}>
              {duration}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kondisi Cuaca</Text>
        {['cerah', 'dingin', 'hujan'].map(weather => (
          <TouchableOpacity
            key={weather}
            style={[styles.option, selections.weather === weather && styles.selectedOption]}
            onPress={() => {
              setSelections(prev => ({ ...prev, weather }));
              // Reset checklist jika sudah ada
              if (checklist.length > 0) {
                setChecklist([]);
                setCheckedItems({});
              }
            }}
          >
            <Text style={[styles.optionText, selections.weather === weather && styles.selectedText]}>
              {weather.charAt(0).toUpperCase() + weather.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.generateButton} onPress={generateChecklist}>
        <Text style={styles.generateButtonText}>Generate Checklist</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.resetButton} onPress={resetChecklist}>
        <Text style={styles.resetButtonText}>✅ Selesai & Simpan ke AI</Text>
      </TouchableOpacity>

      {checklist.length > 0 && (
        <View style={styles.checklistSection}>
          <Text style={styles.checklistTitle}>Smart Checklist (AI)</Text>
          {mlRecommendations.length > 0 && (
            <View style={styles.mlTips}>
              <Text style={styles.mlTipsTitle}>💡 AI Tips:</Text>
              {mlRecommendations.map((tip, index) => (
                <Text key={index} style={styles.mlTipText}>• {tip.message}</Text>
              ))}
            </View>
          )}
          {checklist.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.checklistItem,
                item.recommended && styles.recommendedItem
              ]}
              onPress={() => toggleCheck(index)}
            >
              <Ionicons
                name={checkedItems[index] ? 'checkbox' : 'square-outline'}
                size={SIZES.icon}
                color={checkedItems[index] ? COLORS.success : COLORS.textSecondary}
              />
              <Text style={[
                styles.itemText,
                checkedItems[index] && styles.checkedText
              ]}>
                {item.name}
              </Text>
              {item.essential && (
                <View style={styles.essentialBadge}>
                  <Text style={styles.essentialText}>Penting</Text>
                </View>
              )}
              {item.recommended && (
                <View style={styles.recommendedBadge}>
                  <Text style={styles.recommendedText}>AI</Text>
                </View>
              )}
              {item.frequency > 0 && (
                <Text style={styles.frequencyText}>{item.frequency}x</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}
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
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.sm,
  },
  option: {
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.xs,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.light,
  },
  selectedOption: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.accent + '20',
  },
  optionText: {
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  selectedText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  generateButton: {
    backgroundColor: COLORS.primary,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radius,
    alignItems: 'center',
  },
  generateButtonText: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: COLORS.secondary,
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radius,
    alignItems: 'center',
  },
  resetButtonText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    fontWeight: 'bold',
  },
  checklistSection: {
    padding: SIZES.md,
  },
  checklistTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginBottom: SIZES.xs,
    borderRadius: SIZES.radius,
  },
  itemText: {
    flex: 1,
    marginLeft: SIZES.sm,
    fontSize: SIZES.body,
    color: COLORS.text,
  },
  checkedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  essentialBadge: {
    backgroundColor: COLORS.warning,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  essentialText: {
    fontSize: SIZES.small,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  mlTips: {
    backgroundColor: COLORS.accent + '20',
    padding: SIZES.sm,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.md,
  },
  mlTipsTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SIZES.xs,
  },
  mlTipText: {
    fontSize: SIZES.caption,
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  recommendedItem: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
  },
  recommendedBadge: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SIZES.xs,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: SIZES.xs,
  },
  recommendedText: {
    fontSize: SIZES.small,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  frequencyText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: SIZES.xs,
  },
});