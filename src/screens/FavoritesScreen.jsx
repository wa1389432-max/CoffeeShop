import React, { useCallback, useContext } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import { Heart } from 'lucide-react-native';

import THEME from '../constants';
import { FavoritesContext } from '../context/FavoritesContext';

function FavoritesScreen({ navigation }) {
  const { favoriteItems, removeFromFavorites } = useContext(FavoritesContext);

  const handleOpenCoffeeDetails = useCallback(
    (item) => {
      navigation.navigate('CoffeeDetails', { item });
    },
    [navigation]
  );

  const renderListHeader = useCallback(() =>
    <Text style={styles.title}>
      My Favorites
    </Text>,
    []
  );

  const renderEmptyComponent = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Heart size={55} color={THEME.colors.secondaryText} />

      <Text style={styles.emptyTitle}>
        No Favorites Yet
      </Text>

      <Text style={styles.emptyText}>
        Add your favorite coffee to see it here!
      </Text>
    </View>
  ),
    []
  );

  const renderFavoriteItem = useCallback(({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.cardContent}
        onPress={() => handleOpenCoffeeDetails(item)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={`View ${item.name} details`}
      >
        <Image source={item.image} style={styles.image} />

        <View style={styles.details}>
          <Text style={styles.name}>{item.name}</Text>

          <Text style={styles.description}>{item.description}</Text>

          <Text style={styles.price}>${item.price}</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeFromFavorites(item.id)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={`Remove ${item.name} from favorites`}
      >
        <Heart
          size={22}
          color={THEME.colors.error}
          fill={THEME.colors.error}
        />
      </TouchableOpacity>
    </View>
  ),
    [handleOpenCoffeeDetails, removeFromFavorites]
  );

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteItems}
        keyExtractor={keyExtractor}
        renderItem={renderFavoriteItem}
        ListHeaderComponent={renderListHeader}
        ListEmptyComponent={renderEmptyComponent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: THEME.spacing.lg,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: THEME.spacing.lg,
  },
  title: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.lg,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.white,
    padding: THEME.spacing.md,
    borderRadius: 16,
    marginBottom: THEME.spacing.md,
  },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  details: {
    flex: 1,
    marginLeft: THEME.spacing.md,
  },
  name: {
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
  },
  description: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.xs,
  },
  price: {
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.primary,
    marginTop: THEME.spacing.sm,
  },
  removeButton: {
    padding: THEME.spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginTop: THEME.spacing.lg,
  },
  emptyText: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.sm,
    textAlign: 'center',
  },
});

export default FavoritesScreen;
