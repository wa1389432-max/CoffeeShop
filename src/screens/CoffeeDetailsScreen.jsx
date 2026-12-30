import React, { useState, useContext } from 'react';
import { View, Text, Image, Alert, TouchableOpacity, ScrollView, StyleSheet, } from 'react-native';

import QuantitySelector from '../components/QuantitySelector';
import { ArrowLeft } from 'lucide-react-native';
import THEME from '../constants';
import { CartContext } from '../context/CartContext';
import CustomButton from '../components/CustomButton';

function CoffeeDetailsScreen({ navigation, route }) {
  const { item } = route.params;
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const sizes = [
    { id: 'S', label: 'Small', price: 0 },
    { id: 'M', label: 'Medium', price: 1 },
    { id: 'L', label: 'Large', price: 2 },
  ];

  const selectedSizeData = sizes.find(
    (size) => size.id === selectedSize
  );

  const finalPrice = item.price + selectedSizeData.price;
  const totalPrice = finalPrice * quantity;
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(
      item,
      selectedSize,
      quantity,
      finalPrice
    );

    Alert.alert(
      'Added to Cart',
      `${item.name} added successfully!`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft
            size={24}
            color={THEME.colors.text}
          />
        </TouchableOpacity>

        <Image
          source={item.image}
          style={styles.image}
        />

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.description}>
          {item.description}
        </Text>

        <View style={styles.sizeSection}>
          <Text style={styles.sectionTitle}>
            Size
          </Text>

          <View style={styles.sizeContainer}>
            {sizes.map((size) => (
              <TouchableOpacity
                key={size.id}
                style={[
                  styles.sizeButton,
                  selectedSize === size.id &&
                  styles.selectedSizeButton,
                ]}
                onPress={() => setSelectedSize(size.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.sizeText,
                    selectedSize === size.id &&
                    styles.selectedSizeText,
                  ]}
                >
                  {size.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.quantitySection}>
          <Text style={styles.sectionTitle}>
            Quantity
          </Text>

          <QuantitySelector
            quantity={quantity}
            onIncrease={() => setQuantity(quantity + 1)}
            onDecrease={() => setQuantity(Math.max(1, quantity - 1))
            }
          />
        </View>

        <View style={styles.totalSection}>
          <Text style={styles.sectionTitle}>
            Total Price
          </Text>

          <Text style={styles.price}>
            ${totalPrice.toFixed(2)}
          </Text>
        </View>

        <CustomButton
          title="Add to Cart"
          onPress={handleAddToCart}
        />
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
    padding: THEME.spacing.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: THEME.spacing.lg,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 20,
  },
  name: {
    fontSize: THEME.typography.fontSize.title,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginTop: THEME.spacing.lg,
  },
  description: {
    fontSize: THEME.typography.fontSize.medium,
    color: THEME.colors.secondaryText,
    marginTop: THEME.spacing.sm,
  },

  sizeSection: {
    marginTop: THEME.spacing.xl,
  },

  sectionTitle: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.md,
  },

  sizeContainer: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
  },

  sizeButton: {
    flex: 1,
    paddingVertical: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: 12,
    alignItems: 'center',
  },

  selectedSizeButton: {
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.secondary,
  },

  sizeText: {
    fontSize: THEME.typography.fontSize.medium,
    color: THEME.colors.text,
    fontWeight: THEME.typography.fontWeight.medium,
  },

  selectedSizeText: {
    color: THEME.colors.primary,
    fontWeight: THEME.typography.fontWeight.bold,
  },

  price: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.primary,
    marginTop: THEME.spacing.lg,
  },
  quantitySection: {
    marginTop: THEME.spacing.xl,
  },

  totalSection: {
    marginTop: THEME.spacing.xl,
  },
});
export default CoffeeDetailsScreen;