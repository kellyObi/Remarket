import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import CategoryItem from "../components/CategoryItem";

export default function HomeScreen() {
  const categories = [
    { title: "Electronics", icon: "phone-portrait-outline" },
    { title: "Fashion", icon: "shirt-outline" },
    { title: "Shoes", icon: "footsteps-outline" },
    { title: "Bags", icon: "bag-outline" },
    { title: "Home", icon: "bed-outline" },
  ];

  const featuredProducts = products.filter((product) => product.featured);
  const recentProducts = products.slice(0, 4);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>Re<Text style={styles.logoAccent}>Market</Text></Text>
          <Text style={styles.tagline}>Give great items a second life.</Text>
        </View>

        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={23} color={colors.text} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={21} color={colors.secondaryText} />

        <TextInput
          placeholder="Search for anything..."
          placeholderTextColor={colors.secondaryText}
          style={styles.searchInput}
        />

        <TouchableOpacity>
          <Ionicons name="options-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Promotional Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerLabel}>BUY SMART. SELL EASY.</Text>

          <Text style={styles.bannerTitle}>
            Discover great deals
            {"\n"}for less.
          </Text>

          <Text style={styles.bannerSubtitle}>
            Find your next favorite item.
          </Text>

          <TouchableOpacity style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>Explore now</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.bannerDecoration}>
          <Ionicons name="bag-handle-outline" size={100} color="#FFFFFF" />
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Browse categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category, index) => (
            <View key={index} style={{ marginRight: 14 }}>
              <CategoryItem
                title={category.title}
                icon={category.icon}
                onPress={() => {}}
              />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Featured Products */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Featured finds ✨</Text>
            <Text style={styles.sectionSubtitle}>Handpicked deals just for you</Text>
          </View>

          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {featuredProducts.map((product) => (
            <View key={product.id} style={styles.featuredCard}>
              <ProductCard product={product} onPress={() => {}} />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Recently Listed */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Recently listed</Text>
            <Text style={styles.sectionSubtitle}>Fresh items added to ReMarket</Text>
          </View>

          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.productGrid}>
          {recentProducts.map((product) => (
            <View key={product.id} style={styles.gridItem}>
              <ProductCard product={product} onPress={() => {}} />
            </View>
          ))}
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>ReMarket · Buy better. Sell smarter.</Text>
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

  logo: {
    fontSize: 29,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -1,
  },

  logoAccent: {
    color: colors.primary,
  },

  tagline: {
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 3,
  },

  notificationButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    position: "relative",
  },

  notificationDot: {
    position: "absolute",
    top: 9,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 54,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 22,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
    outlineStyle: "none",
  },

  banner: {
    marginHorizontal: 20,
    borderRadius: 22,
    backgroundColor: colors.primary,
    minHeight: 190,
    overflow: "hidden",
    flexDirection: "row",
    marginBottom: 28,
  },

  bannerContent: {
    flex: 1,
    padding: 20,
    zIndex: 2,
  },

  bannerLabel: {
    color: "#E4D7FF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  bannerTitle: {
    color: colors.white,
    fontSize: 25,
    fontWeight: "800",
    lineHeight: 30,
  },

  bannerSubtitle: {
    color: "#E9DEFF",
    fontSize: 12,
    marginTop: 8,
  },

  bannerButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    marginTop: 15,
    gap: 7,
  },

  bannerButtonText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 12,
  },

  bannerDecoration: {
    position: "absolute",
    right: 12,
    bottom: 15,
    opacity: 0.15,
    transform: [{ rotate: "-15deg" }],
  },

  section: {
    marginBottom: 28,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 4,
  },

  seeAll: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 12,
  },

  featuredCard: {
    width: 190,
    marginLeft: 20,
  },

  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  gridItem: {
    width: "48%",
    marginBottom: 15,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 25,
    marginTop: 5,
  },

  footerText: {
    color: colors.secondaryText,
    fontSize: 11,
  },
});