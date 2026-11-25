import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState(
    products.filter((product) => product.featured)
  );

  const removeFavorite = (id) => {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((product) => product.id !== id)
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Favorites</Text>
          <Text style={styles.subtitle}>Items you love, all in one place.</Text>
        </View>

        <View style={styles.heartIcon}>
          <Ionicons name="heart" size={22} color={colors.primary} />
        </View>
      </View>

      {/* Favorites Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>
          {favorites.length} saved {favorites.length === 1 ? "item" : "items"}
        </Text>
      </View>

      {/* Favorites Grid */}
      {favorites.length > 0 ? (
        <View style={styles.productGrid}>
          {favorites.map((product) => (
            <View key={product.id} style={styles.productItem}>
              <ProductCard product={product} onPress={() => {}} />

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFavorite(product.id)}
              >
                <Ionicons name="heart" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ) : (
        /* Empty Favorites */
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="heart-outline" size={48} color={colors.primary} />
          </View>

          <Text style={styles.emptyTitle}>No favorites yet</Text>

          <Text style={styles.emptySubtitle}>
            When you find something you love, tap the heart icon to save it here.
          </Text>

          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreButtonText}>Explore items</Text>
            <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Keep track of your favorite finds. 💜</Text>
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
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    color: colors.text,
  },

  subtitle: {
    fontSize: 13,
    color: colors.secondaryText,
    marginTop: 4,
  },

  heartIcon: {
    width: 45,
    height: 45,
    backgroundColor: colors.primaryLight,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  countContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  countText: {
    fontSize: 13,
    color: colors.secondaryText,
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
    position: "relative",
  },

  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },

  emptyState: {
    alignItems: "center",
    paddingHorizontal: 35,
    paddingTop: 65,
    paddingBottom: 70,
  },

  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 32,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: colors.text,
  },

  emptySubtitle: {
    fontSize: 13,
    color: colors.secondaryText,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
  },

  exploreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 13,
    marginTop: 22,
  },

  exploreButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 25,
  },

  footerText: {
    fontSize: 12,
    color: colors.secondaryText,
  },
});