  
  import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ExploreScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Electronics",
    "Shoes",
    "Bags",
    "Accessories",
    "Fashion",
    "Home",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Explore</Text>
          <Text style={styles.subtitle}>Find something worth owning.</Text>
        </View>

        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={21} color={colors.secondaryText} />

        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          placeholderTextColor={colors.secondaryText}
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={20} color={colors.secondaryText} />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <View style={styles.categorySection}>
        <Text style={styles.sectionTitle}>Categories</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.activeCategory,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.activeCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Product count and sort */}
      <View style={styles.listHeader}>
        <View>
          <Text style={styles.sectionTitle}>Discover items</Text>
          <Text style={styles.resultText}>
            {filteredProducts.length} items available
          </Text>
        </View>

        <TouchableOpacity style={styles.sortButton}>
          <Ionicons name="swap-vertical-outline" size={16} color={colors.text} />
          <Text style={styles.sortText}>Sort</Text>
        </TouchableOpacity>
      </View>

      {/* Products */}
      <View style={styles.productGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <View key={product.id} style={styles.productItem}>
              <ProductCard
  product={product}
  onPress={() =>
    navigation.navigate("ProductDetails", { product })
  }
/>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={45} color={colors.secondaryText} />
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptyText}>
              Try another search or choose a different category.
            </Text>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
            >
              <Text style={styles.resetButtonText}>Reset filters</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>You're all caught up!</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
  },

  subtitle: {
    color: colors.secondaryText,
    fontSize: 13,
    marginTop: 4,
  },

  filterButton: {
    width: 45,
    height: 45,
    backgroundColor: colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 25,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
    outlineStyle: "none",
  },

  categorySection: {
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
    marginHorizontal: 20,
    marginBottom: 12,
  },

  categoryButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginLeft: 10,
  },

  activeCategory: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text,
  },

  activeCategoryText: {
    color: colors.white,
  },

  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingRight: 20,
  },

  resultText: {
    marginLeft: 20,
    marginTop: -5,
    fontSize: 12,
    color: colors.secondaryText,
  },

  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 8,
    gap: 5,
  },

  sortText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: "600",
  },

  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  productItem: {
    width: "48%",
    marginBottom: 15,
  },

  emptyState: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 50,
    paddingHorizontal: 30,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
    marginTop: 15,
  },

  emptyText: {
    fontSize: 13,
    color: colors.secondaryText,
    textAlign: "center",
    marginTop: 7,
    lineHeight: 20,
  },

  resetButton: {
    marginTop: 18,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 12,
  },

  resetButtonText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 13,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 25,
  },

  footerText: {
    color: colors.secondaryText,
    fontSize: 12,
  },
});