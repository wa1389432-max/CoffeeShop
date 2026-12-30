import React from 'react';
import {View,Text,StyleSheet,ScrollView,} from 'react-native';

import { CheckCircle } from 'lucide-react-native';
import THEME from '../constants';
import CustomButton from '../components/CustomButton';

function OrderConfirmationScreen({ route, navigation }) {
  const { order } = route.params;

  const handleBackToHome = () => {
    navigation.navigate('MainTabs', {
      screen: 'Home',
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.successContainer}>
        <CheckCircle
          size={75}
          color={THEME.colors.success}
        />

        <Text style={styles.successTitle}>
          Order Placed Successfully!
        </Text>

        <Text style={styles.successMessage}>
          Thank you for ordering with us.
          Your coffee is on its way!
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Order Details
        </Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Order ID</Text>

          <Text style={styles.value}>
            {order.id}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Customer</Text>

          <Text style={styles.value}>
            {order.customerName}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Phone</Text>

          <Text style={styles.value}>
            {order.phone}
          </Text>
        </View>

        <View style={styles.addressContainer}>
          <Text style={styles.label}>
            Delivery Address
          </Text>

          <Text style={styles.address}>
            {order.address}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Ordered Items
        </Text>

        {order.items.map((item) => (
          <View
            key={`${item.id}-${item.selectedSize}`}
            style={styles.itemRow}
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

        <View style={styles.detailRow}>
          <Text style={styles.label}>Subtotal</Text>

          <Text style={styles.value}>
            ${order.subtotal.toFixed(2)}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Delivery Fee</Text>

          <Text style={styles.value}>
            ${order.deliveryFee.toFixed(2)}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.grandTotalLabel}>
            Grand Total
          </Text>

          <Text style={styles.grandTotalValue}>
            ${order.grandTotal.toFixed(2)}
          </Text>
        </View>
      </View>

      <CustomButton
        title="Back to Home"
        onPress={handleBackToHome}
      />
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

  successContainer: {
    alignItems: 'center',
    marginVertical: THEME.spacing.xl,
  },

  successTitle: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.success,
    textAlign: 'center',
    marginTop: THEME.spacing.lg,
  },

  successMessage: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
    textAlign: 'center',
    marginTop: THEME.spacing.sm,
  },

  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 16,
    padding: THEME.spacing.lg,
    marginBottom: THEME.spacing.xl,
  },

  sectionTitle: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.lg,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  },

  label: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
  },

  value: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
    fontWeight: THEME.typography.fontWeight.medium,
    flexShrink: 1,
    textAlign: 'right',
  },

  addressContainer: {
    marginBottom: THEME.spacing.md,
  },

  address: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
    marginTop: THEME.spacing.xs,
  },

  divider: {
    height: 1,
    backgroundColor: THEME.colors.border,
    marginVertical: THEME.spacing.lg,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
});

export default OrderConfirmationScreen;
