import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';

export default function SafetyScreen() {
  const safetyData = [
    {
      category: 'Persiapan Fisik',
      icon: 'fitness-outline',
      color: COLORS.success,
      gradient: ['#4CAF50', '#66BB6A'],
      items: [
        'Latihan kardio minimal 2 minggu sebelum pendakian',
        'Pemanasan dan pendinginan yang cukup',
        'Istirahat yang cukup sebelum mendaki',
        'Konsumsi makanan bergizi seimbang'
      ]
    },
    {
      category: 'Keselamatan Pendakian',
      icon: 'shield-checkmark-outline',
      color: COLORS.danger,
      gradient: ['#F44336', '#EF5350'],
      items: [
        'Selalu mendaki bersama tim, jangan sendirian',
        'Bawa perlengkapan P3K dan obat-obatan pribadi',
        'Gunakan pakaian dan sepatu yang sesuai',
        'Bawa senter/headlamp dengan baterai cadangan',
        'Informasikan rencana pendakian kepada keluarga'
      ]
    },
    {
      category: 'Etika Pendakian',
      icon: 'people-outline',
      color: COLORS.primary,
      gradient: ['#2E7D32', '#4CAF50'],
      items: [
        'Hormati pendaki lain dan masyarakat lokal',
        'Jaga ketenangan, hindari suara keras',
        'Bantu pendaki lain yang membutuhkan',
        'Patuhi aturan dan jam operasional gunung',
        'Daftar di pos pendakian resmi'
      ]
    },
    {
      category: 'Pelestarian Lingkungan',
      icon: 'leaf-outline',
      color: COLORS.accent,
      gradient: ['#66BB6A', '#81C784'],
      items: [
        'Bawa turun semua sampah (Leave No Trace)',
        'Jangan memetik tanaman atau mengambil batu',
        'Gunakan jalur yang sudah ada',
        'Jangan membuat api unggun sembarangan',
        'Gunakan sabun biodegradable untuk mandi',
        'Buang air di tempat yang jauh dari sumber air'
      ]
    },
    {
      category: 'Cuaca & Kondisi Alam',
      icon: 'partly-sunny-outline',
      color: COLORS.warning,
      gradient: ['#FF9800', '#FFB74D'],
      items: [
        'Cek prakiraan cuaca sebelum berangkat',
        'Siap mengubah rencana jika cuaca buruk',
        'Pahami tanda-tanda hipotermia dan heat stroke',
        'Waspadai jalur licin saat hujan',
        'Hindari mendaki saat musim hujan ekstrem'
      ]
    },
    {
      category: 'Navigasi & Orientasi',
      icon: 'compass-outline',
      color: COLORS.secondary,
      gradient: ['#5D4037', '#8D6E63'],
      items: [
        'Pelajari peta dan jalur sebelum mendaki',
        'Bawa kompas dan GPS/smartphone',
        'Tandai titik-titik penting dalam perjalanan',
        'Jangan memaksakan diri jika tersesat',
        'Minta bantuan guide lokal jika diperlukan'
      ]
    }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Header */}
      <View style={styles.heroHeader}>
        <View style={styles.headerContent}>
          <Ionicons name="shield-checkmark" size={SIZES.iconLg} color={COLORS.white} />
          <View style={styles.headerText}>
            <Text style={styles.title}>Safety & Etika</Text>
            <Text style={styles.subtitle}>Panduan Keselamatan & Etika Pendakian</Text>
          </View>
        </View>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Ionicons name="shield-checkmark" size={SIZES.iconLg} color={COLORS.success} />
          <Text style={styles.statNumber}>{safetyData.length}</Text>
          <Text style={styles.statLabel}>Kategori</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="list" size={SIZES.iconLg} color={COLORS.primary} />
          <Text style={styles.statNumber}>{safetyData.reduce((sum, section) => sum + section.items.length, 0)}</Text>
          <Text style={styles.statLabel}>Tips Total</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="checkmark-done" size={SIZES.iconLg} color={COLORS.warning} />
          <Text style={styles.statNumber}>100%</Text>
          <Text style={styles.statLabel}>Essential</Text>
        </View>
      </View>

      {/* Safety Categories */}
      <View style={styles.contentSection}>
        {safetyData.map((section, index) => (
          <View key={index} style={styles.categoryCard}>
            <View style={styles.categoryHeader}>
              <View style={[styles.iconContainer, { backgroundColor: section.color + '20' }]}>
                <Ionicons name={section.icon} size={SIZES.iconLg} color={section.color} />
              </View>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryTitle}>{section.category}</Text>
                <Text style={styles.categorySubtitle}>{section.items.length} panduan penting</Text>
              </View>
              <View style={[styles.priorityBadge, { backgroundColor: section.color }]}>
                <Text style={styles.priorityText}>!</Text>
              </View>
            </View>
            
            <View style={styles.categoryContent}>
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.listItem}>
                  <View style={[styles.bullet, { backgroundColor: section.color }]} />
                  <Text style={styles.listText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* Important Notice */}
      <View style={styles.noticeCard}>
        <View style={styles.noticeHeader}>
          <Ionicons name="warning" size={SIZES.iconLg} color={COLORS.warning} />
          <Text style={styles.noticeTitle}>⚠️ Peringatan Penting</Text>
        </View>
        <Text style={styles.noticeText}>
          Keselamatan adalah prioritas utama dalam setiap pendakian. Jangan ragu untuk membatalkan atau mengubah rencana pendakian jika kondisi tidak memungkinkan. Lebih baik kecewa hari ini daripada menyesal selamanya.
        </Text>
        <View style={styles.noticeFooter}>
          <Ionicons name="heart" size={SIZES.iconSm} color={COLORS.danger} />
          <Text style={styles.noticeFooterText}>Stay Safe, Happy Hiking!</Text>
        </View>
      </View>

      {/* Emergency Contacts */}
      <View style={styles.emergencySection}>
        <Text style={styles.emergencyTitle}>🚨 Kontak Darurat</Text>
        <View style={styles.emergencyGrid}>
          <TouchableOpacity style={styles.emergencyCard}>
            <Ionicons name="call" size={SIZES.iconLg} color={COLORS.danger} />
            <Text style={styles.emergencyName}>Basarnas</Text>
            <Text style={styles.emergencyNumber}>115</Text>
            <Text style={styles.emergencyDesc}>Search & Rescue</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.emergencyCard}>
            <Ionicons name="medical" size={SIZES.iconLg} color={COLORS.success} />
            <Text style={styles.emergencyName}>Ambulans</Text>
            <Text style={styles.emergencyNumber}>118</Text>
            <Text style={styles.emergencyDesc}>Medical Emergency</Text>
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
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.md,
    marginTop: -SIZES.lg,
    marginBottom: SIZES.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginHorizontal: SIZES.xs,
    borderRadius: SIZES.radiusLg,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statNumber: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginVertical: SIZES.xs,
    fontFamily: 'System',
  },
  statLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontFamily: 'System',
    textAlign: 'center',
  },
  contentSection: {
    paddingHorizontal: SIZES.md,
  },
  categoryCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLg,
    marginBottom: SIZES.md,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.xs,
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  categorySubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontFamily: 'System',
  },
  priorityBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    fontWeight: '700',
    fontFamily: 'System',
  },
  categoryContent: {
    padding: SIZES.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.sm,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 8,
    marginRight: SIZES.sm,
  },
  listText: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
    lineHeight: 22,
    fontFamily: 'System',
  },
  noticeCard: {
    backgroundColor: COLORS.warning + '10',
    margin: SIZES.md,
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  noticeTitle: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.xs,
    fontFamily: 'System',
  },
  noticeText: {
    fontSize: SIZES.body,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SIZES.sm,
    fontFamily: 'System',
  },
  noticeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noticeFooterText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.xs,
    fontFamily: 'System',
  },
  emergencySection: {
    padding: SIZES.md,
  },
  emergencyTitle: {
    fontSize: SIZES.h3,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.md,
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  emergencyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  emergencyCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginHorizontal: SIZES.xs,
    borderRadius: SIZES.radiusLg,
    alignItems: 'center',
    elevation: 4,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.danger,
  },
  emergencyName: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SIZES.xs,
    fontFamily: 'System',
  },
  emergencyNumber: {
    fontSize: SIZES.h3,
    color: COLORS.danger,
    fontWeight: '700',
    marginTop: SIZES.xs,
    fontFamily: 'System',
  },
  emergencyDesc: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: SIZES.xs,
    textAlign: 'center',
    fontFamily: 'System',
  },
});