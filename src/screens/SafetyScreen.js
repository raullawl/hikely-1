import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants';

export default function SafetyScreen() {
  const safetyData = [
    {
      category: 'Persiapan Fisik',
      icon: 'fitness-outline',
      color: COLORS.success,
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
      color: COLORS.warning,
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
      color: COLORS.secondary,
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
      color: COLORS.danger,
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
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Safety & Etika</Text>
        <Text style={styles.subtitle}>Panduan Keselamatan Pendakian</Text>
      </View>

      <View style={styles.content}>
        {safetyData.map((section, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: section.color + '20' }]}>
                <Ionicons name={section.icon} size={SIZES.iconLg} color={section.color} />
              </View>
              <Text style={styles.cardTitle}>{section.category}</Text>
            </View>
            
            <View style={styles.cardContent}>
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.listItem}>
                  <View style={[styles.bullet, { backgroundColor: section.color }]} />
                  <Text style={styles.listText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <View style={styles.footerCard}>
            <Ionicons name="information-circle" size={SIZES.iconLg} color={COLORS.primary} />
            <View style={styles.footerContent}>
              <Text style={styles.footerTitle}>Ingat!</Text>
              <Text style={styles.footerText}>
                Keselamatan adalah prioritas utama. Jangan ragu untuk membatalkan atau mengubah rencana pendakian jika kondisi tidak memungkinkan.
              </Text>
            </View>
          </View>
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
  content: {
    padding: SIZES.md,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLg,
    marginBottom: SIZES.md,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  cardTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  cardContent: {
    padding: SIZES.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: SIZES.sm,
  },
  listText: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.text,
    lineHeight: 22,
  },
  footer: {
    marginTop: SIZES.md,
  },
  footerCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary + '10',
    padding: SIZES.md,
    borderRadius: SIZES.radiusLg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  footerContent: {
    flex: 1,
    marginLeft: SIZES.sm,
  },
  footerTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SIZES.xs,
  },
  footerText: {
    fontSize: SIZES.body,
    color: COLORS.text,
    lineHeight: 22,
  },
});