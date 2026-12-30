import React, { createContext, useState, useEffect, } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartContext = createContext();

const CART_STORAGE_KEY = 'coffee_shop_cart';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load saved cart when app starts
  useEffect(() => {
    const loadCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem(
          CART_STORAGE_KEY
        );

        if (savedCart !== null) {
          setCartItems(JSON.parse(savedCart));
        }
      } catch (error) {
        console.log('Cart loading error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, []);

  // Save cart whenever cartItems change
  useEffect(() => {
    const saveCart = async () => {
      if (loading) {
        return;
      }

      try {
        await AsyncStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify(cartItems)
        );
      } catch (error) {
        console.log('Cart saving error:', error);
      }
    };

    saveCart();
  }, [cartItems, loading]);

  // Add product to cart
  const addToCart = (item, selectedSize, quantity, unitPrice) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (cartItem) =>
          cartItem.id === item.id &&
          cartItem.selectedSize === selectedSize
      );

      if (existingItem) {
        return previousItems.map((cartItem) =>
          cartItem.id === item.id &&
            cartItem.selectedSize === selectedSize
            ? {
              ...cartItem,
              quantity: cartItem.quantity + quantity,
            }
            : cartItem
        );
      }

      return [
        ...previousItems,
        {
          ...item,
          selectedSize,
          quantity,
          unitPrice,
        },
      ];
    });
  };

  // Update product quantity
  const updateCartQuantity = (id, selectedSize, newQuantity) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id && item.selectedSize === selectedSize
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Remove product from cart
  const removeFromCart = (id, selectedSize) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) =>
          !(item.id === id && item.selectedSize === selectedSize)
      )
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}