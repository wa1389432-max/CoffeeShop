import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

import THEME from '../constants';

function CategoryItem({ title, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.container,selected && styles.selectedContainer,]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.title,selected && styles.selectedTitle,]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    borderRadius: 12,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedContainer: {
    backgroundColor: THEME.colors.primary,
  },

  title: {
    fontSize: THEME.typography.fontSize.regular,
    fontWeight: THEME.typography.fontWeight.medium,
    color: THEME.colors.text,
  },

  selectedTitle: {
    color: THEME.colors.white,
  },
});

export default CategoryItem;