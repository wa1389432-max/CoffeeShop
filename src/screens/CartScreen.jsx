import React, { useCallback, useContext, useMemo } from 'react';
import {FlatList,Image,StyleSheet,Text,TouchableOpacity,View,} from 'react-native';
import { Minus, Plus, Trash2 } from 'lucide-react-native';

import CustomButton from '../components/CustomButton';
import THEME from '../constants';
import { CartContext } from '../context/CartContext';

function CartScreen({ navigation }) {
  const { cartItems, updateCartQuantity, removeFromCart } =
    useContext(CartContext);

  const grandTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0
      ),
    [cartItems]
  );

  const renderListHeader = useCallback(
    () => <Text style={styles.title}>My Cart</Text>,
    []
  );

  const renderEmptyComponent = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Your Cart is Empty</Text>

        <Text style={styles.emptyText}>
          Add some delicious coffee to your cart!
        </Text>
      </View>
    ),
    []
  );

  const renderListFooter = useCallback(() => {
    if (cartItems.length === 0) {
      return null;
    }

    return (
      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Grand Total</Text>

          <Text style={styles.totalPrice}>
            ${grandTotal.toFixed(2)}
          </Text>
        </View>

        <CustomButton
          title="Proceed to Checkout"
          onPress={() => navigation.navigate('Checkout')}
        />
      </View>
    );
  }, [cartItems.length, grandTotal, navigation]);

  const renderCartItem = useCallback(
    ({ item }) => {
      const subtotal = item.unitPrice * item.quantity;
      const isMinimumQuantity = item.quantity <= 1;

      return (
        <View style={styles.cartItem}>
          <Image source={item.image} style={styles.image} />

          <View style={styles.details}>
            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.size}>Size: {item.selectedSize}</Text>

            <Text style={styles.price}>
              ${item.unitPrice.toFixed(2)}
            </Text>

            <Text style={styles.subtotal}>
              Subtotal: ${subtotal.toFixed(2)}
            </Text>

            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() =>
                  updateCartQuantity(
                    item.id,
                    item.selectedSize,
                    item.quantity - 1
                  )
                }
                disabled={isMinimumQuantity}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={`Decrease ${item.name} quantity`}
              >
                <Minus
                  size={16}
                  color={
                    isMinimumQuantity
                      ? THEME.colors.secondaryText
                      : THEME.colors.text
                  }
                />
              </TouchableOpacity>

              <Text style={styles.quantity}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() =>
                  updateCartQuantity(
                    item.id,
                    item.selectedSize,
                    item.quantity + 1
                  )
                }
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={`Increase ${item.name} quantity`}
              >
                <Plus size={16} color={THEME.colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => removeFromCart(item.id, item.selectedSize)}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${item.name} from cart`}
          >
            <Trash2 size={20} color={THEME.colors.error} />
          </TouchableOpacity>
        </View>
      );
    },
    [removeFromCart, updateCartQuantity]
  );

  const keyExtractor = useCallback(
    (item) => `${item.id}-${item.selectedSize}`,
    []
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={keyExtractor}
        renderItem={renderCartItem}
        ListHeaderComponent={renderListHeader}
        ListEmptyComponent={renderEmptyComponent}
        ListFooterComponentStyle={
          cartItems.length > 0 ? styles.listFooter : undefined
        }
        ListFooterComponent={renderListFooter}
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
  listFooter: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.lg,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.white,
    padding: THEME.spacing.md,
    borderRadius: 16,
    marginBottom: THEME.spacing.md,
    alignItems: 'center',
  },
  image: {
    width: 90,
    height: 100,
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
  size: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.xs,
  },
  price: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.text,
    marginTop: THEME.spacing.xs,
  },
  subtotal: {
    fontSize: THEME.typography.fontSize.regular,
    fontWeight: THEME.typography.fontWeight.semibold,
    color: THEME.colors.primary,
    marginTop: THEME.spacing.xs,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.md,
    marginTop: THEME.spacing.sm,
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
  },
  removeButton: {
    padding: THEME.spacing.sm,
    alignSelf: 'flex-start',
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
  },
  emptyText: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.sm,
    textAlign: 'center',
  },
  footer: {
    marginTop: THEME.spacing.sm,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.colors.white,
    padding: THEME.spacing.lg,
    borderRadius: 12,
    marginBottom: THEME.spacing.sm,
  },
  totalLabel: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
  },
  totalPrice: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.primary,
  },
});

export default CartScreen;
