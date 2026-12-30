import React from 'react';
import {View,Text,TouchableOpacity,StyleSheet,} from 'react-native';

import { Bell } from 'lucide-react-native';
import THEME from '../constants';

function Header({ title, subtitle, onNotificationPress }) {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>

      <TouchableOpacity
        style={styles.iconButton}
        onPress={onNotificationPress}
        activeOpacity={0.8}
      >
        <Bell
          size={22}
          color={THEME.colors.text}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  subtitle: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
  },
  title: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginTop: THEME.spacing.xs,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Header;
