import React, { useState, useCallback } from 'react';
import {View,Text,StyleSheet,FlatList,ActivityIndicator,RefreshControl,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import THEME from '../constants';

const ORDERS_STORAGE_KEY = 'coffee_shop_orders';

function OrderHistoryScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Load orders from AsyncStorage
  const loadOrders = async () => {
    try {
      const savedOrders = await AsyncStorage.getItem(
        ORDERS_STORAGE_KEY
      );

      if (savedOrders !== null) {
        const parsedOrders = JSON.parse(savedOrders);

        // Latest order first
        setOrders(
          Array.isArray(parsedOrders) ? parsedOrders : []
        );
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.log('Order history loading error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load orders whenever screen becomes active
  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  // Pull to refresh
  const handleRefresh = () => {
    setRefreshing(true);
    loadOrders();
  };

  // Format order date
  const formatDate = (date) => {
    if (!date) {
      return 'Date unavailable';
    }

    const formattedDate = new Date(date);

    if (Number.isNaN(formattedDate.getTime())) {
      return 'Date unavailable';
    }

    return formattedDate.toLocaleString();
  };

  // Render each order
  const renderOrder = ({ item }) => {
    return (
      <View style={styles.orderCard}>
        {/* Order Header */}
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderIdLabel}>
              Order ID
            </Text>

            <Text style={styles.orderId}>
              {item.id}
            </Text>
          </View>

          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {item.status || 'Placed'}
            </Text>
          </View>
        </View>

        {/* Order Date */}
        <Text style={styles.date}>
          {formatDate(item.orderDate)}
        </Text>

        <View style={styles.divider} />

        {/* Ordered Items */}
        <Text style={styles.sectionTitle}>
          Ordered Items
        </Text>

        {Array.isArray(item.items) &&
          item.items.map((coffee, index) => (
            <View
              key={`${coffee.id}-${coffee.selectedSize}-${index}`}
              style={styles.itemRow}
            >
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>
                  {coffee.name}
                </Text>

                <Text style={styles.itemDetails}>
                  Size: {coffee.selectedSize} | Qty: {coffee.quantity}
                </Text>
              </View>

              <Text style={styles.itemPrice}>
                ${(
                  Number(coffee.unitPrice || 0) *
                  Number(coffee.quantity || 0)
                ).toFixed(2)}
              </Text>
            </View>
          ))}

        <View style={styles.divider} />

        {/* Customer Details */}
        <Text style={styles.customerLabel}>
          Delivery Address
        </Text>

        <Text style={styles.customerValue}>
          {item.address || 'Not available'}
        </Text>

        {/* Grand Total */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            Total Amount
          </Text>

          <Text style={styles.totalValue}>
            ${Number(item.grandTotal || 0).toFixed(2)}
          </Text>
        </View>
      </View>
    );
  };

  // Loading state
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator
          size="large"
          color={THEME.colors.primary}
        />

        <Text style={styles.loadingText}>
          Loading Orders...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My Orders
      </Text>

      <Text style={styles.subtitle}>
        Your previous coffee orders
      </Text>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>
            ☕
          </Text>

          <Text style={styles.emptyTitle}>
            No Orders Yet
          </Text>

          <Text style={styles.emptyMessage}>
            You haven't placed any orders yet.
            Your orders will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item, index) =>
            item.id ? item.id.toString() : index.toString()
          }
          renderItem={renderOrder}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[THEME.colors.primary]}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    paddingTop: THEME.spacing.xl,
  },

  title: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginHorizontal: THEME.spacing.xl,
  },

  subtitle: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
    marginHorizontal: THEME.spacing.xl,
    marginTop: THEME.spacing.xs,
    marginBottom: THEME.spacing.lg,
  },

  listContent: {
    paddingHorizontal: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxxl,
  },

  orderCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 16,
    padding: THEME.spacing.lg,
    marginBottom: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },

  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  orderIdLabel: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
  },

  orderId: {
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginTop: THEME.spacing.xs,
  },

  statusBadge: {
    backgroundColor: '#DDF3E5',
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
    borderRadius: 20,
  },

  statusText: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.success,
    fontWeight: THEME.typography.fontWeight.semibold,
  },

  date: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.md,
  },

  divider: {
    height: 1,
    backgroundColor: THEME.colors.border,
    marginVertical: THEME.spacing.lg,
  },

  sectionTitle: {
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: THEME.typography.fontWeight.semibold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.md,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: THEME.spacing.md,
  },

  itemInfo: {
    flex: 1,
    marginRight: THEME.spacing.md,
  },

  itemName: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
    fontWeight: THEME.typography.fontWeight.medium,
  },

  itemDetails: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.xs,
  },

  itemPrice: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
    fontWeight: THEME.typography.fontWeight.semibold,
  },

  customerLabel: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
  },

  customerValue: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
    marginTop: THEME.spacing.xs,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: THEME.spacing.lg,
  },

  totalLabel: {
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
  },

  totalValue: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.primary,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.colors.background,
  },

  loadingText: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.md,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.xxl,
  },

  emptyIcon: {
    fontSize: 65,
    marginBottom: THEME.spacing.lg,
  },

  emptyTitle: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.sm,
  },

  emptyMessage: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default OrderHistoryScreen;
