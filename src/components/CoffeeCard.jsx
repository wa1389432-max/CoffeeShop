import React, { useContext } from 'react';
import { View, Text, Image, Alert, TouchableOpacity, StyleSheet, } from 'react-native';

import { Plus, Heart } from 'lucide-react-native';
import THEME from '../constants';
import { FavoritesContext } from '../context/FavoritesContext';
import { CartContext } from '../context/CartContext';

function CoffeeCard({ item, onPress, onAdd }) {

  const { addToFavorites, removeFromFavorites, isFavorite, } = useContext(FavoritesContext);
  const { addToCart } = useContext(CartContext);
  const favorite = isFavorite(item.id);
  const handleFavorite = () => {
    if (favorite) {
      removeFromFavorites(item.id);
    } else {
      addToFavorites(item);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View>
        <Image
          source={item.image}
          style={styles.image}
        />

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavorite}
          activeOpacity={0.8}
        >
          <Heart
            size={20}
            color={
              favorite
                ? THEME.colors.error
                : THEME.colors.text
            }
            fill={
              favorite
                ? THEME.colors.error
                : 'transparent'
            }
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.description}>
        {item.description}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.price}>${item.price}</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {addToCart(item, 'M', 1, item.price);
          Alert.alert(
              'Added to Cart!',
              `${item.name} has been added to your cart.`
            );
          }}
        >
          <Plus size={20} color={THEME.colors.white} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.border,
    padding: THEME.spacing.md,
    borderRadius: 16,
    width: 165,
  },

  image: {
    width: '100%',
    height: 110,
    borderRadius: 12,
  },

  favoriteButton: {
    position: 'absolute',
    top: THEME.spacing.sm,
    right: THEME.spacing.sm,
    backgroundColor: THEME.colors.white,
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },

  name: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginTop: THEME.spacing.md,
  },

  description: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.xs,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: THEME.spacing.md,
  },

  price: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
  },

  addButton: {
    backgroundColor: THEME.colors.primary,
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default CoffeeCard;