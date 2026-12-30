import React from 'react';
import {View,TextInput,StyleSheet,} from 'react-native';

import { Search } from 'lucide-react-native';
import THEME from '../constants';

function SearchBar({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.container}>
      <Search
        size={20}
        color={THEME.colors.secondaryText}
      />

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || 'Search coffee...'}
        placeholderTextColor={THEME.colors.secondaryText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
    paddingHorizontal: THEME.spacing.lg,
    borderRadius: 12,
    height: 52,
    gap: THEME.spacing.md,
  },

  input: {
    flex: 1,
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
  },
});

export default SearchBar;