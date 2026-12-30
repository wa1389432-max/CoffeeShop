import React, { useState } from 'react';
import { View, Text, ScrollView, FlatList, StyleSheet, } from 'react-native';

import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import CategoryItem from '../components/CategoryItem';
import CoffeeCard from '../components/CoffeeCard';
import COFFEE_DATA from '../data/coffeeData';

import THEME from '../constants';

function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Cappuccino',
    'Espresso',
    'Latte',
    'Americano',
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>

        <Header
          subtitle="Welcome back!"
          title="Find your favorite coffee"
          onNotificationPress={() => console.log('Notification pressed')}
        />

        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search coffee..."
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {categories.map((category) => (
            <View key={category} style={styles.categoryItem}>
              <CategoryItem
                title={category}
                selected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
              />
            </View>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Coffee</Text>
        </View>

        <FlatList
          data={COFFEE_DATA.filter((item) => {
            const matchesCategory =
              selectedCategory === 'All' ||
              item.category === selectedCategory;

            const matchesSearch = item.name
              .toLowerCase()
              .includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
          })}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CoffeeCard
              item={item}
              onPress={() =>
                navigation.navigate('CoffeeDetails', {
                  item: item,
                })
              }
              onAdd={() => console.log(item.name, 'added to cart')}
            />
          )}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
          contentContainerStyle={styles.productList}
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
    gap: THEME.spacing.xl,
  },
  productList: {
    gap: THEME.spacing.md,
  },
  productRow: {
    justifyContent: 'space-between',
    columnGap: THEME.spacing.xs,
  },
  sectionHeader: {
    marginTop: THEME.spacing.sm,
  },
  sectionTitle: {
    fontSize: THEME.typography.fontSize.large,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
  },
  categoryItem: {
    marginRight: THEME.spacing.sm,
  },
  placeholder: {
    color: THEME.colors.secondaryText,
    fontSize: THEME.typography.fontSize.regular,
  },
});
export default HomeScreen;