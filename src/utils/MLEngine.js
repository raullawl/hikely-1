import AsyncStorage from '@react-native-async-storage/async-storage';

class HikelyMLEngine {
  constructor() {
    this.userProfile = {
      experienceLevel: 'beginner', // beginner, intermediate, advanced
      preferredDuration: '1 hari',
      commonWeather: 'cerah',
      frequentItems: {},
      hikingHistory: [],
      riskProfile: 'low' // low, medium, high
    };
  }

  // Load user data dan profile
  async loadUserProfile() {
    try {
      const profile = await AsyncStorage.getItem('userProfile');
      const history = await AsyncStorage.getItem('hikingHistory');
      
      if (profile) this.userProfile = { ...this.userProfile, ...JSON.parse(profile) };
      if (history) this.userProfile.hikingHistory = JSON.parse(history);
      
      this.analyzeUserBehavior();
    } catch (error) {
      console.log('Error loading profile:', error);
    }
  }

  // Analisis pola perilaku pengguna
  analyzeUserBehavior() {
    const history = this.userProfile.hikingHistory;
    if (history.length === 0) return;

    // Analisis tingkat pengalaman berdasarkan frekuensi dan kompleksitas
    const avgComplexity = history.reduce((sum, h) => sum + this.getComplexityScore(h), 0) / history.length;
    if (avgComplexity > 7 && history.length > 10) this.userProfile.experienceLevel = 'advanced';
    else if (avgComplexity > 4 && history.length > 5) this.userProfile.experienceLevel = 'intermediate';

    // Analisis preferensi durasi
    const durationCounts = history.reduce((acc, h) => {
      acc[h.duration] = (acc[h.duration] || 0) + 1;
      return acc;
    }, {});
    this.userProfile.preferredDuration = Object.keys(durationCounts).reduce((a, b) => 
      durationCounts[a] > durationCounts[b] ? a : b
    );

    // Analisis item yang sering digunakan
    history.forEach(h => {
      if (h.checkedItems) {
        h.checkedItems.forEach(item => {
          this.userProfile.frequentItems[item] = (this.userProfile.frequentItems[item] || 0) + 1;
        });
      }
    });

    this.saveUserProfile();
  }

  // Hitung skor kompleksitas pendakian
  getComplexityScore(hiking) {
    let score = 0;
    if (hiking.level === 'berat') score += 5;
    else if (hiking.level === 'sedang') score += 3;
    else score += 1;
    
    if (hiking.duration === '>1 hari') score += 3;
    if (hiking.weather === 'hujan') score += 2;
    else if (hiking.weather === 'dingin') score += 1;
    
    return score;
  }

  // Generate rekomendasi personal untuk Home
  generateHomeRecommendations() {
    const recommendations = [];
    
    // Rekomendasi berdasarkan experience level
    if (this.userProfile.experienceLevel === 'beginner') {
      recommendations.push({
        type: 'safety',
        title: 'Tips untuk Pendaki Pemula',
        message: 'Mulai dengan jalur yang mudah dan selalu mendaki bersama yang berpengalaman',
        priority: 'high'
      });
    }

    // Rekomendasi berdasarkan cuaca yang sering
    if (this.userProfile.commonWeather === 'hujan') {
      recommendations.push({
        type: 'equipment',
        title: 'Persiapan Cuaca Hujan',
        message: 'Jangan lupa jas hujan dan cover bag untuk melindungi perlengkapan',
        priority: 'medium'
      });
    }

    // Rekomendasi item yang sering terlupa
    const forgottenItems = this.findForgottenItems();
    if (forgottenItems.length > 0) {
      recommendations.push({
        type: 'reminder',
        title: 'Item yang Sering Terlupa',
        message: `Pastikan membawa: ${forgottenItems.slice(0, 2).join(', ')}`,
        priority: 'high'
      });
    }

    return recommendations.sort((a, b) => 
      a.priority === 'high' ? -1 : b.priority === 'high' ? 1 : 0
    );
  }

  // Generate checklist cerdas berdasarkan ML
  generateSmartChecklist(level, duration, weather) {
    let items = this.getBaseItems();
    
    // Tambah item berdasarkan kondisi
    items = items.concat(this.getConditionalItems(level, duration, weather));
    
    // Tambah item berdasarkan preferensi pengguna
    items = items.concat(this.getPersonalizedItems());
    
    // Hapus duplikat berdasarkan nama item
    const uniqueItems = items.filter((item, index, self) => 
      index === self.findIndex(i => i.name === item.name)
    );
    
    // Prioritas berdasarkan frekuensi penggunaan
    return uniqueItems.map(item => ({
      ...item,
      recommended: this.isHighlyRecommended(item.name),
      frequency: this.userProfile.frequentItems[item.name] || 0
    })).sort((a, b) => b.frequency - a.frequency);
  }

  // Generate tips Smart Assist yang kontekstual
  generateContextualTips(currentConditions = {}) {
    const tips = [];
    const { level, weather, timeOfDay } = currentConditions;

    // Tips berdasarkan experience level
    if (this.userProfile.experienceLevel === 'beginner') {
      tips.push({
        category: 'safety',
        message: 'Sebagai pendaki pemula, selalu informasikan rencana kepada keluarga',
        relevance: 0.9
      });
    }

    // Tips berdasarkan cuaca
    if (weather === 'hujan' || this.userProfile.commonWeather === 'hujan') {
      tips.push({
        category: 'weather',
        message: 'Cuaca hujan meningkatkan risiko hipotermia, jaga suhu tubuh',
        relevance: 0.8
      });
    }

    // Tips berdasarkan waktu
    if (timeOfDay === 'malam') {
      tips.push({
        category: 'safety',
        message: 'Pendakian malam memerlukan persiapan ekstra, pastikan headlamp berfungsi',
        relevance: 0.7
      });
    }

    return tips.sort((a, b) => b.relevance - a.relevance);
  }

  // Generate konten Safety prioritas
  generatePrioritizedSafety() {
    const safetyContent = [
      { id: 1, title: 'Persiapan Fisik', risk: 'medium', relevance: 0.8 },
      { id: 2, title: 'Keselamatan Pendakian', risk: 'high', relevance: 0.9 },
      { id: 3, title: 'Cuaca & Kondisi Alam', risk: 'high', relevance: 0.7 },
      { id: 4, title: 'Navigasi & Orientasi', risk: 'medium', relevance: 0.6 },
      { id: 5, title: 'Etika Pendakian', risk: 'low', relevance: 0.5 },
      { id: 6, title: 'Pelestarian Lingkungan', risk: 'low', relevance: 0.4 }
    ];

    // Prioritas berdasarkan risk dan experience level
    return safetyContent.map(content => ({
      ...content,
      priority: this.calculateSafetyPriority(content)
    })).sort((a, b) => b.priority - a.priority);
  }

  // Helper methods
  getBaseItems() {
    return [
      { name: 'Air minum', essential: true, category: 'basic' },
      { name: 'Makanan ringan', essential: true, category: 'basic' },
      { name: 'Sepatu hiking', essential: true, category: 'basic' },
      { name: 'Tas ransel', essential: true, category: 'basic' }
    ];
  }

  getConditionalItems(level, duration, weather) {
    const items = [];
    
    if (level === 'sedang' || level === 'berat') {
      items.push({ name: 'Trekking pole', essential: false, category: 'advanced' });
      items.push({ name: 'Headlamp', essential: true, category: 'advanced' });
    }
    
    if (duration === '>1 hari') {
      items.push({ name: 'Tenda', essential: true, category: 'camping' });
      items.push({ name: 'Sleeping bag', essential: true, category: 'camping' });
    }
    
    if (weather === 'hujan') {
      items.push({ name: 'Jas hujan', essential: true, category: 'weather' });
      items.push({ name: 'Cover bag', essential: true, category: 'weather' });
    }
    
    return items;
  }

  getPersonalizedItems() {
    const personalItems = [];
    const frequentItems = Object.keys(this.userProfile.frequentItems)
      .filter(item => this.userProfile.frequentItems[item] > 2);
    
    frequentItems.forEach(item => {
      personalItems.push({
        name: item,
        essential: false,
        category: 'personal',
        reason: 'Sering Anda gunakan'
      });
    });
    
    return personalItems;
  }

  findForgottenItems() {
    const commonItems = ['Power bank', 'Obat-obatan', 'Sunblock', 'Topi'];
    return commonItems.filter(item => 
      !this.userProfile.frequentItems[item] || this.userProfile.frequentItems[item] < 2
    );
  }

  isHighlyRecommended(itemName) {
    return (this.userProfile.frequentItems[itemName] || 0) > 3;
  }

  calculateSafetyPriority(content) {
    let priority = content.relevance;
    
    if (content.risk === 'high') priority += 0.3;
    else if (content.risk === 'medium') priority += 0.1;
    
    if (this.userProfile.experienceLevel === 'beginner' && content.risk === 'high') {
      priority += 0.2;
    }
    
    return priority;
  }

  // Simpan data untuk pembelajaran
  async recordHikingSession(sessionData) {
    console.log('Recording session:', sessionData);
    
    this.userProfile.hikingHistory.push({
      ...sessionData,
      timestamp: sessionData.timestamp || new Date().toISOString()
    });
    
    // Batasi history maksimal 50 entries
    if (this.userProfile.hikingHistory.length > 50) {
      this.userProfile.hikingHistory = this.userProfile.hikingHistory.slice(-50);
    }
    
    await this.saveUserProfile();
    this.analyzeUserBehavior();
    
    console.log('Total history:', this.userProfile.hikingHistory.length);
    console.log('Experience level:', this.userProfile.experienceLevel);
  }

  async saveUserProfile() {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(this.userProfile));
      await AsyncStorage.setItem('hikingHistory', JSON.stringify(this.userProfile.hikingHistory));
    } catch (error) {
      console.log('Error saving profile:', error);
    }
  }
}

export default new HikelyMLEngine();