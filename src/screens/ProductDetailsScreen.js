import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import products from "../data/products";

export default function ProductDetailsScreen({ route, navigation }) {
  const product = route?.params?.product || products[0];

  const imageSource = product.image
    ? { uri: product.image }
    : null;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Product Image */}
        <View style={styles.imageContainer}>
          {imageSource ? (
            <Image
              source={imageSource}
              style={styles.productImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="image-outline" size={60} color={colors.secondaryText} />
            </View>
          )}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation?.goBack?.()}
          >
            <Ionicons name="arrow-back" size={23} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons name="heart-outline" size={23} color={colors.primary} />
          </TouchableOpacity>

          <View style={styles.photoCount}>
            <Ionicons name="images-outline" size={14} color="#FFFFFF" />
            <Text style={styles.photoCountText}>1/1</Text>
          </View>
        </View>

        {/* Product Information */}
        <View style={styles.content}>

          <View style={styles.categoryRow}>
            <Text style={styles.category}>{product.category}</Text>
            <View style={styles.conditionBadge}>
              <Text style={styles.conditionText}>
                {product.condition || "Good condition"}
              </Text>
            </View>
          </View>

          <Text style={styles.productName}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>
              {Number(product.price).toLocaleString("en-US")} FCFA
            </Text>

            {product.oldPrice && (
              <Text style={styles.oldPrice}>
                {Number(product.oldPrice).toLocaleString("en-US")} FCFA
              </Text>
            )}
          </View>

          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={18}
              color={colors.secondaryText}
            />
            <Text style={styles.location}>
              {product.location || "Location not specified"}
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionTitle}>Product Description</Text>

          <Text style={styles.description}>
            {product.description ||
              `This ${product.name} is available on ReMarket. Contact the seller for more information about its features and condition.`}
          </Text>

          <View style={styles.divider} />

          {/* Seller Information */}
          <Text style={styles.sectionTitle}>Seller Information</Text>

          <View style={styles.sellerCard}>
            <View style={styles.sellerAvatar}>
              <Ionicons name="person" size={27} color={colors.primary} />
            </View>

            <View style={styles.sellerInfo}>
              <Text style={styles.sellerName}>ReMarket Seller</Text>
              <Text style={styles.sellerSubtitle}>
                Marketplace member
              </Text>
            </View>

            <TouchableOpacity style={styles.viewProfileButton}>
              <Text style={styles.viewProfileText}>View</Text>
            </TouchableOpacity>
          </View>

          {/* Safety Information */}
          <View style={styles.safetyCard}>
            <Ionicons
              name="shield-checkmark-outline"
              size={25}
              color={colors.success}
            />

            <View style={styles.safetyTextContainer}>
              <Text style={styles.safetyTitle}>Shop with confidence</Text>
              <Text style={styles.safetySubtitle}>
                Always inspect items and agree on safe meeting arrangements
                before completing a transaction.
              </Text>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.messageButton}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
          <Text style={styles.messageButtonText}>Contact Seller</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  imageContainer: {
    height: 340,
    backgroundColor: colors.primaryLight,
    position: "relative",
  },

  productImage: {
    width: "100%",
    height: "100%",
  },

  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  backButton: {
    position: "absolute",
    top: 45,
    left: 18,
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  favoriteButton: {
    position: "absolute",
    top: 45,
    right: 18,
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  photoCount: {
    position: "absolute",
    bottom: 15,
    right: 18,
    backgroundColor: "rgba(0,0,0,0.65)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 15,
  },

  photoCountText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  content: {
    padding: 20,
  },

  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  category: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "700",
  },

  conditionBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  conditionText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },

  productName: {
    fontSize: 23,
    fontWeight: "800",
    color: colors.text,
    marginTop: 12,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 10,
  },

  price: {
    fontSize: 22,
    fontWeight: "900",
    color: colors.primary,
  },

  oldPrice: {
    fontSize: 13,
    color: colors.secondaryText,
    textDecorationLine: "line-through",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 6,
  },

  location: {
    color: colors.secondaryText,
    fontSize: 13,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 22,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 12,
  },

  description: {
    fontSize: 13,
    color: colors.secondaryText,
    lineHeight: 22,
  },

  sellerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },

  sellerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  sellerInfo: {
    flex: 1,
    marginLeft: 12,
  },

  sellerName: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.text,
  },

  sellerSubtitle: {
    fontSize: 11,
    color: colors.secondaryText,
    marginTop: 4,
  },

  viewProfileButton: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  viewProfileText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 12,
  },

  safetyCard: {
    flexDirection: "row",
    backgroundColor: "#EAF8F0",
    padding: 15,
    borderRadius: 15,
    marginTop: 22,
    gap: 12,
  },

  safetyTextContainer: {
    flex: 1,
  },

  safetyTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.text,
  },

  safetySubtitle: {
    fontSize: 11,
    color: colors.secondaryText,
    lineHeight: 18,
    marginTop: 5,
  },

  bottomActions: {
    flexDirection: "row",
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  messageButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    borderWidth: 1.5,
    borderColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 13,
  },

  messageButtonText: {
    color: colors.primary,
    fontWeight: "800",
    fontSize: 12,
  },

  buyButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 13,
  },

  buyButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
});