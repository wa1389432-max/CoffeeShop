
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AppNavigation from './AppNavigation';
import CoffeeDetailsScreen from '../screens/CoffeeDetailsScreen';
import { CartProvider } from '../context/CartContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import RegisterScreen from '../screens/RegisterScreen';
import LoginScreen from '../screens/LoginScreen';
import { AuthProvider, AuthContext } from '../context/AuthContext';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrderConfirmationScreen from '../screens/OrderConfirmationScreen';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';
import SplashScreen from '../screens/SplashScreen';

const Stack = createNativeStackNavigator();

function NavigationContent() {
  const { user, loading } = useContext(AuthContext);

  // Firebase authentication check
  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >
        {user ? (
          <>
            <Stack.Screen
              name="MainTabs"
              component={AppNavigation}
            />
            <Stack.Screen
              name="CoffeeDetails"
              component={CoffeeDetailsScreen}
            />
            <Stack.Screen
              name="Checkout"
              component={CheckoutScreen}
            />
            <Stack.Screen
              name="OrderConfirmation"
              component={OrderConfirmationScreen}
            />
            <Stack.Screen
              name="OrderHistory"
              component={OrderHistoryScreen}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function RootNavigation() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <NavigationContent />
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default RootNavigation;
