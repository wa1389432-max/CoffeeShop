import React, {createContext,useState,useEffect,} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FavoritesContext = createContext();

const FAVORITES_STORAGE_KEY = 'coffee_shop_favorites';

export function FavoritesProvider({ children }) {
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load saved favorites when app starts
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const savedFavorites = await AsyncStorage.getItem(
          FAVORITES_STORAGE_KEY
        );

        if (savedFavorites !== null) {
          setFavoriteItems(JSON.parse(savedFavorites));
        }
      } catch (error) {
        console.log('Favorites loading error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  // Save favorites whenever favoriteItems change
  useEffect(() => {
    const saveFavorites = async () => {
      if (loading) {
        return;
      }

      try {
        await AsyncStorage.setItem(
          FAVORITES_STORAGE_KEY,
          JSON.stringify(favoriteItems)
        );
      } catch (error) {
        console.log('Favorites saving error:', error);
      }
    };

    saveFavorites();
  }, [favoriteItems, loading]);

  // Add coffee to favorites
  const addToFavorites = (item) => {
    setFavoriteItems((previousItems) => {
      const alreadyFavorite = previousItems.some(
        (favorite) => favorite.id === item.id
      );

      if (alreadyFavorite) {
        return previousItems;
      }

      return [...previousItems, item];
    });
  };

  // Remove coffee from favorites
  const removeFromFavorites = (id) => {
    setFavoriteItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Check whether coffee is already favorite
  const isFavorite = (id) => {
    return favoriteItems.some((item) => item.id === id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteItems,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        loading,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}