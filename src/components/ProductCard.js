import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";

export default function ProductCard({ product, onPress }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 650,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
    >
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.85}
        onPress={onPress}
      >
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
          />

          {/* Favorite Icon */}
          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons
              name="heart-outline"
              size={18}
              color={colors.text}
            />
          </TouchableOpacity>

          {/* Product Condition */}
          <View style={styles.conditionBadge}>
            <Text style={styles.conditionText}>
              {product.condition}
            </Text>
          </View>
        </View>

        {/* Product Details */}
        <View style={styles.details}>
          <Text style={styles.productName} numberOfLines={1}>
            {product.name}
          </Text>

          <Text style={styles.price}>
            {product.price.toLocaleString("en-US")} FCFA
          </Text>

          {product.oldPrice ? (
            <Text style={styles.oldPrice}>
              {product.oldPrice.toLocaleString("en-US")} FCFA
            </Text>
          ) : null}

          {/* Location */}
          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={13}
              color={colors.secondaryText}
            />

            <Text style={styles.location}>
              Bamenda
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },

  imageContainer: {
    height: 155,
    backgroundColor: "#F1EDF7",
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },

  conditionBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: colors.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  conditionText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: "600",
  },

  details: {
    padding: 10,
  },

  productName: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 5,
  },

  price: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.primary,
  },

  oldPrice: {
    fontSize: 11,
    color: colors.secondaryText,
    textDecorationLine: "line-through",
    marginTop: 2,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 3,
  },

  location: {
    fontSize: 11,
    color: colors.secondaryText,
  },
});