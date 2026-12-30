import React from 'react';
import {View,Text,TouchableOpacity,StyleSheet,} from 'react-native';

import { Plus, Minus } from 'lucide-react-native';
import THEME from '../constants';

function QuantitySelector({ quantity, onIncrease, onDecrease }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={onDecrease}
        disabled={quantity <= 1}
        activeOpacity={0.8}
      >
        <Minus
          size={18}
          color={
            quantity <= 1
              ? THEME.colors.secondaryText
              : THEME.colors.text
          }
        />
      </TouchableOpacity>

      <Text style={styles.quantity}>
        {quantity}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onIncrease}
        activeOpacity={0.8}
      >
        <Plus
          size={18}
          color={THEME.colors.text}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.lg,
  },
  button: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    minWidth: 20,
    textAlign: 'center',
  },
});
export default QuantitySelector;