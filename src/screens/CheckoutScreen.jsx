import React, { useContext, useState } from 'react';
import {View,Text,TextInput,StyleSheet,ScrollView,Alert,ActivityIndicator,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartContext } from '../context/CartContext';
import THEME from '../constants';
import CustomButton from '../components/CustomButton';

const ORDERS_STORAGE_KEY = 'coffee_shop_orders';

function CheckoutScreen({ navigation }) {
  const { cartItems, clearCart } = useContext(CartContext);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.unitPrice * item.quantity,
    0
  );

  // Delivery fee
  const deliveryFee = 2;

  // Final total
  const grandTotal = subtotal + deliveryFee;

  // Place order
  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    if (!customerName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }

    if (!address.trim()) {
      setError('Please enter your delivery address.');
      return;
    }

    if (phone.trim().length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError('');
    setIsPlacingOrder(true);

    try {
      // Generate unique order ID
      const orderId = `ORD-${Date.now()}`;

      // Create new order object
      const newOrder = {
        id: orderId,
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        items: cartItems,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        grandTotal: grandTotal,
        orderDate: new Date().toISOString(),
        status: 'Placed',
      };

      // Get previously saved orders
      const savedOrders = await AsyncStorage.getItem(
        ORDERS_STORAGE_KEY
      );

      const previousOrders = savedOrders
        ? JSON.parse(savedOrders)
        : [];

      // Add new order to previous orders
      const updatedOrders = [
        newOrder,
        ...previousOrders,
      ];

      // Save all orders
      await AsyncStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify(updatedOrders)
      );

      // Clear cart only after order is saved
      clearCart();

      // Navigate to confirmation screen
      navigation.replace('OrderConfirmation', {
        order: newOrder,
      });

    } catch (err) {
      console.log('Order placement error:', err);

      Alert.alert(
        'Order Failed',
        'Something went wrong while placing your order. Please try again.'
      );
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Checkout</Text>

      {/* Delivery Information */}
      <Text style={styles.sectionTitle}>
        Delivery Information
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor={THEME.colors.secondaryText}
        value={customerName}
        onChangeText={setCustomerName}
      />

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        placeholderTextColor={THEME.colors.secondaryText}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={15}
      />

      <TextInput
        style={[styles.input, styles.addressInput]}
        placeholder="Delivery Address"
        placeholderTextColor={THEME.colors.secondaryText}
        value={address}
        onChangeText={setAddress}
        multiline
      />

      {/* Order Summary */}
      <Text style={styles.sectionTitle}>
        Order Summary
      </Text>

      {cartItems.map((item) => (
        <View
          key={`${item.id}-${item.selectedSize}`}
          style={styles.orderItem}
        >
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>
              {item.name}
            </Text>

            <Text style={styles.itemDetails}>
              Size: {item.selectedSize} | Qty: {item.quantity}
            </Text>
          </View>

          <Text style={styles.itemPrice}>
            ${(item.unitPrice * item.quantity).toFixed(2)}
          </Text>
        </View>
      ))}

      <View style={styles.divider} />

      {/* Price Details */}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>
          Subtotal
        </Text>

        <Text style={styles.totalValue}>
          ${subtotal.toFixed(2)}
        </Text>
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>
          Delivery Fee
        </Text>

        <Text style={styles.totalValue}>
          ${deliveryFee.toFixed(2)}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.grandTotalLabel}>
          Grand Total
        </Text>

        <Text style={styles.grandTotalValue}>
          ${grandTotal.toFixed(2)}
        </Text>
      </View>

      {/* Validation Error */}
      {error ? (
        <Text style={styles.errorText}>
          {error}
        </Text>
      ) : null}

      {/* Place Order Button */}
      <View style={styles.buttonContainer}>
        {isPlacingOrder ? (
          <ActivityIndicator
            size="large"
            color={THEME.colors.primary}
          />
        ) : (
          <CustomButton
            title="Place Order"
            onPress={handlePlaceOrder}
            disabled={cartItems.length === 0}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },

  content: {
    padding: THEME.spacing.xl,
    paddingBottom: THEME.spacing.xxxl,
  },

  title: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xl,
  },

  sectionTitle: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.semibold,
    color: THEME.colors.text,
    marginTop: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
  },

  input: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: 12,
    padding: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
    fontSize: THEME.typography.fontSize.medium,
    color: THEME.colors.text,
  },

  addressInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },

  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.lg,
  },

  itemInfo: {
    flex: 1,
    marginRight: THEME.spacing.md,
  },

  itemName: {
    fontSize: THEME.typography.fontSize.regular,
    fontWeight: THEME.typography.fontWeight.semibold,
    color: THEME.colors.text,
  },

  itemDetails: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.xs,
  },

  itemPrice: {
    fontSize: THEME.typography.fontSize.regular,
    fontWeight: THEME.typography.fontWeight.semibold,
    color: THEME.colors.text,
  },

  divider: {
    height: 1,
    backgroundColor: THEME.colors.border,
    marginVertical: THEME.spacing.md,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: THEME.spacing.md,
  },

  totalLabel: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
  },

  totalValue: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
  },

  grandTotalLabel: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
  },

  grandTotalValue: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.primary,
  },

  errorText: {
    color: THEME.colors.error,
    marginBottom: THEME.spacing.md,
    fontSize: THEME.typography.fontSize.regular,
  },

  buttonContainer: {
    marginTop: THEME.spacing.lg,
  },
});

export default CheckoutScreen;
