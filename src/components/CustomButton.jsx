import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

import THEME from '../constants';

function CustomButton({ title, onPress, disabled = false }) {
  return (
    <TouchableOpacity
      style={[styles.button,disabled && { opacity: 0.6 },]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: THEME.colors.primary,
    padding: THEME.spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: THEME.colors.white,
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: THEME.typography.fontWeight.semibold,
  },
});

export default CustomButton;