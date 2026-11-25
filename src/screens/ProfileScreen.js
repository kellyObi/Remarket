import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";

export default function ProfileScreen() {
  const menuItems = [
    {
      title: "My Listings",
      subtitle: "Manage items you've posted",
      icon: "pricetags-outline",
      color: "#6C35DE",
    },
    {
      title: "My Purchases",
      subtitle: "View your purchased items",
      icon: "bag-check-outline",
      color: "#2196F3",
    },
    {
      title: "Favorites",
      subtitle: "Items you've saved",
      icon: "heart-outline",
      color: "#E74C78",
    },
    {
      title: "My Orders",
      subtitle: "Track your orders",
      icon: "receipt-outline",
      color: "#F39C12",
    },
    {
      title: "Settings",
      subtitle: "Account and app preferences",
      icon: "settings-outline",
      color: "#7F8C8D",
    },
    {
      title: "Help & Support",
      subtitle: "Get help or contact us",
      icon: "help-circle-outline",
      color: "#16A085",
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>

        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={38} color={colors.primary} />
        </View>

        <Text style={styles.userName}>Your Name</Text>
        <Text style={styles.userEmail}>yourname@email.com</Text>

        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="create-outline" size={16} color={colors.primary} />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Statistics */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Listings</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Sold</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>
      </View>

      {/* Menu */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Account</Text>

        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <View
              style={[
                styles.menuIcon,
                { backgroundColor: item.color + "15" },
              ]}
            >
              <Ionicons name={item.icon} size={21} color={item.color} />
            </View>

            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={19}
              color={colors.secondaryText}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Sell Banner */}
      <TouchableOpacity style={styles.sellBanner} activeOpacity={0.85}>
        <View style={styles.sellBannerIcon}>
          <Ionicons name="add-circle" size={30} color="#FFFFFF" />
        </View>

        <View style={styles.sellBannerText}>
          <Text style={styles.sellBannerTitle}>Have something to sell?</Text>
          <Text style={styles.sellBannerSubtitle}>
            Turn unused items into cash today.
          </Text>
        </View>

        <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} activeOpacity={0.7}>
        <Ionicons name="log-out-outline" size={20} color={colors.danger} />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <Text style={styles.version}>ReMarket v1.0.0</Text>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Buy better. Sell smarter. ♻️</Text>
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

  headerTitle: {
    fontSize: 27,
    fontWeight: "800",
    color: colors.text,
  },

  settingsButton: {
    width: 44,
    height: 44,
    backgroundColor: colors.white,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },

  profileCard: {
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 22,
    paddingVertical: 25,
    borderWidth: 1,
    borderColor: colors.border,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  userName: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },

  userEmail: {
    fontSize: 13,
    color: colors.secondaryText,
    marginTop: 5,
  },

  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 15,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 10,
  },

  editButtonText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 12,
  },

  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 18,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },

  statItem: {
    alignItems: "center",
    flex: 1,
  },

  statNumber: {
    fontSize: 21,
    fontWeight: "800",
    color: colors.primary,
  },

  statLabel: {
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 4,
  },

  statDivider: {
    height: 35,
    width: 1,
    backgroundColor: colors.border,
  },

  menuSection: {
    marginTop: 30,
    marginHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 12,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 13,
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },

  menuIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },

  menuTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  menuTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },

  menuSubtitle: {
    fontSize: 11,
    color: colors.secondaryText,
    marginTop: 3,
  },

  sellBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 17,
    borderRadius: 18,
  },

  sellBannerIcon: {
    marginRight: 12,
  },

  sellBannerText: {
    flex: 1,
  },

  sellBannerTitle: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },

  sellBannerSubtitle: {
    color: "#E8DDFF",
    fontSize: 11,
    marginTop: 4,
  },

  logoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 20,
    marginTop: 25,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#F2D8DB",
    borderRadius: 14,
    backgroundColor: "#FFF8F8",
  },

  logoutText: {
    color: colors.danger,
    fontWeight: "700",
    fontSize: 14,
  },

  version: {
    textAlign: "center",
    color: colors.secondaryText,
    fontSize: 11,
    marginTop: 15,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 20,
  },

  footerText: {
    color: colors.secondaryText,
    fontSize: 12,
  },
});