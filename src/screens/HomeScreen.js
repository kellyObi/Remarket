
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  Animated,
  Dimensions,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductsContext";
function ScrollReveal({ children, scrollY }) {
  const cardRef = useRef(null);
  const [position, setPosition] = useState(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(45)).current;

  const measureCard = () => {
    if (cardRef.current) {
      cardRef.current.measureInWindow((x, y, width, height) => {
        setPosition({ y, height });
      });
    }
  };

  useEffect(() => {
    if (!position || hasAnimated) return;

    const screenHeight = Dimensions.get("window").height;
    const currentTop = position.y - scrollY;
    const currentBottom = currentTop + position.height;

    if (currentTop < screenHeight - 40 && currentBottom > 0) {
      setHasAnimated(true);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          tension: 45,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [position, scrollY, hasAnimated]);

  return (
    <Animated.View
      ref={cardRef}
      onLayout={measureCard}
      style={{
        opacity,
        transform: [{ translateY }],
      }}
    >
      {children}
    </Animated.View>
  );
}
export default function HomeScreen({ navigation }) {
  const { allProducts } = useProducts();
const [scrollY, setScrollY] = useState(0);
  const categories = [
    {
      name: "Electronics",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
    },
    {
      name: "Fashion",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    },
    {
      name: "Shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    },
    {
      name: "Bags",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    },
  ];

  const featuredProducts = allProducts.filter(
    (product) => product.featured
  );

  const recentProducts = allProducts.slice(0, 4);

  return (
    <View style={styles.screen}>
     <ScrollView
  style={styles.container}
  showsVerticalScrollIndicator={false}
  scrollEventThrottle={16}
  onScroll={(event) =>
    setScrollY(event.nativeEvent.contentOffset.y)
  }
>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              Re<Text style={styles.logoAccent}>Market</Text>
            </Text>
            <Text style={styles.tagline}>
              Buy better. Sell smarter.
            </Text>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity
              style={styles.headerIcon}
              onPress={() => navigation.navigate("Explore")}
            >
              <Ionicons name="search-outline" size={23} color={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={23}
                color={colors.text}
              />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>2</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="bag-outline" size={24} color={colors.text} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEARCH BAR */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate("Explore")}
        >
          <Ionicons
            name="search-outline"
            size={21}
            color={colors.secondaryText}
          />
          <Text style={styles.searchPlaceholder}>
            Search for anything...
          </Text>
          <Ionicons
            name="options-outline"
            size={21}
            color={colors.primary}
          />
        </TouchableOpacity>

        {/* MAIN BANNER */}
        <ImageBackground
          source={{
            uri: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000",
          }}
          style={styles.heroBanner}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay}>
            <Text style={styles.heroSmall}>
              DISCOVER MORE. SPEND LESS.
            </Text>

            <Text style={styles.heroTitle}>
              Great Finds,{"\n"}Better Prices.
            </Text>

            <Text style={styles.heroSubtitle}>
              Find pre-loved treasures at amazing prices.
            </Text>

            <TouchableOpacity
              style={styles.heroButton}
              onPress={() => navigation.navigate("Explore")}
            >
              <Text style={styles.heroButtonText}>Shop Now</Text>
              <Ionicons
                name="arrow-forward"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* TOP PRODUCTS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Products</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("Explore")}
            >
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
  <ScrollReveal scrollY={scrollY}>
    <ProductCard
      product={product}
      onPress={() =>
        navigation.navigate("ProductDetails", { product })
      }
    />
  </ScrollReveal>
</View>
            ))}
          </ScrollView>
        </View>

        {/* CATEGORIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shop by Categories</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("Explore")}
            >
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.name}
                style={styles.categoryCard}
                activeOpacity={0.85}
                onPress={() => navigation.navigate("Explore")}
              >
                <Image
                  source={{ uri: category.image }}
                  style={styles.categoryImage}
                  resizeMode="cover"
                />

                <View style={styles.categoryLabel}>
                  <Text style={styles.categoryName}>
                    {category.name}
                  </Text>
                  <Ionicons
                    name="arrow-forward-circle"
                    size={21}
                    color={colors.primary}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* SELL BANNER */}
        <View style={styles.secondBanner}>
          <View style={styles.secondBannerContent}>
            <Text style={styles.secondBannerTitle}>
              Have something{"\n"}to sell?
            </Text>

            <Text style={styles.secondBannerSubtitle}>
              Turn unused items into cash.
            </Text>

            <TouchableOpacity
              style={styles.secondBannerButton}
              onPress={() => navigation.navigate("Sell")}
            >
              <Text style={styles.secondBannerButtonText}>
                Start Selling
              </Text>
              <Ionicons
                name="arrow-forward"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>

          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
            }}
            style={styles.secondBannerImage}
          />
        </View>

        {/* RECENTLY LISTED */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recently Listed</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("Explore")}
            >
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {recentProducts.length === 0 ? (
            <Text style={styles.emptyText}>
              No listings yet. Be the first to sell something!
            </Text>
          ) : (
            <View style={styles.recentGrid}>
              {recentProducts.map((product) => (
               <View key={product.id} style={styles.recentCard}>
  <ScrollReveal scrollY={scrollY}>
    <ProductCard
      product={product}
      onPress={() =>
        navigation.navigate("ProductDetails", { product })
      }
    />
  </ScrollReveal>
</View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ReMarket · Give great items a second life 💜
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
  },

  header: {
    paddingTop: 18,
    paddingHorizontal: 20,
    paddingBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.white,
  },

  logo: {
    fontSize: 27,
    fontWeight: "900",
    color: colors.primary,
  },

  logoAccent: {
    color: colors.text,
  },

  tagline: {
    fontSize: 11,
    color: colors.secondaryText,
    marginTop: 3,
  },

  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  headerIcon: {
    position: "relative",
    padding: 4,
  },

  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: colors.primary,
    minWidth: 17,
    height: 17,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginTop: 17,
    marginBottom: 20,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 10,
  },

  searchPlaceholder: {
    flex: 1,
    color: colors.secondaryText,
    fontSize: 13,
  },

  heroBanner: {
    height: 205,
    marginHorizontal: 18,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: colors.primary,
  },

  heroImage: {
    borderRadius: 20,
  },

  heroOverlay: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "rgba(48, 20, 100, 0.68)",
  },

  heroSmall: {
    fontSize: 10,
    color: "#E9DDFF",
    fontWeight: "800",
    letterSpacing: 1,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "900",
    lineHeight: 32,
    marginTop: 8,
  },

  heroSubtitle: {
    color: "#F0E9FF",
    fontSize: 11,
    marginTop: 7,
  },

  heroButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 9,
    marginTop: 13,
    gap: 8,
  },

  heroButtonText: {
    color: colors.primary,
    fontWeight: "800",
    fontSize: 12,
  },

  section: {
    marginTop: 27,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: colors.text,
  },

  seeAll: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "800",
  },

  productCard: {
    width: 190,
    marginLeft: 18,
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    rowGap: 13,
  },

  categoryCard: {
    width: "48.5%",
    backgroundColor: colors.white,
    borderRadius: 17,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },

  categoryImage: {
    width: "100%",
    height: 115,
  },

  categoryLabel: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 11,
    paddingVertical: 11,
  },

  categoryName: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.text,
  },

  secondBanner: {
    marginHorizontal: 18,
    marginTop: 28,
    minHeight: 165,
    borderRadius: 20,
    backgroundColor: colors.primary,
    flexDirection: "row",
    overflow: "hidden",
    alignItems: "center",
  },

  secondBannerContent: {
    flex: 1,
    paddingLeft: 17,
    paddingVertical: 18,
    zIndex: 2,
  },

  secondBannerTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "900",
    lineHeight: 26,
  },

  secondBannerSubtitle: {
    color: "#E9DDFF",
    fontSize: 11,
    marginTop: 7,
  },

  secondBannerButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginTop: 13,
  },

  secondBannerButtonText: {
    color: colors.primary,
    fontWeight: "800",
    fontSize: 11,
  },

  secondBannerImage: {
    width: "43%",
    height: 165,
    resizeMode: "cover",
  },

  recentGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },

  recentCard: {
    width: "48%",
    marginBottom: 15,
  },

  emptyText: {
    color: colors.secondaryText,
    fontSize: 13,
    textAlign: "center",
    padding: 20,
  },

  footer: {
    paddingVertical: 25,
    alignItems: "center",
  },

  footerText: {
    color: colors.secondaryText,
    fontSize: 11,
  },
});