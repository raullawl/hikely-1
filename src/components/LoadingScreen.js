import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants';

export default function LoadingScreen({ message = 'Memuat...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.white} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  message: {
    marginTop: SIZES.md,
    fontSize: SIZES.body,
    color: COLORS.white,
  },
});