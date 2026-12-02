import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";

export default function WelcomeScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(buttonAnim, {
      toValue: 1,
      duration: 900,
      delay: 700,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.logoCircle}>
          <Ionicons name="bag-handle" size={55} color={colors.white} />
        </View>

        <Text style={styles.logo}>ReMarket</Text>
        <Text style={styles.tagline}>
          Give pre-loved items a new life.
        </Text>

        <View style={styles.illustration}>
          <Ionicons name="cart-outline" size={110} color={colors.primary} />
          <View style={styles.smallCircle}>
            <Ionicons name="heart" size={25} color={colors.white} />
          </View>
        </View>

        <Text style={styles.heading}>
          Buy and Sell with Ease
        </Text>

        <Text style={styles.description}>
          Discover amazing second-hand items, find great deals,
          and give your unused belongings a new home.
        </Text>
      </Animated.View>

      <Animated.View
        style={[styles.buttons, { opacity: buttonAnim }]}
      >
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signupButton}
          onPress={() => navigation.navigate("Signup")}
        >
          <Text style={styles.signupText}>Create Account</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Your marketplace, your community.
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 28,
    justifyContent: "space-between",
    paddingTop: 75,
    paddingBottom: 35,
  },
  content: {
    alignItems: "center",
  },
  logoCircle: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  logo: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.primary,
  },
  tagline: {
    fontSize: 14,
    color: colors.secondaryText,
    marginTop: 5,
  },
  illustration: {
    marginTop: 35,
    marginBottom: 25,
    width: 180,
    height: 150,
    borderRadius: 25,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  smallCircle: {
    position: "absolute",
    right: 15,
    top: 15,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
  },
  description: {
    fontSize: 15,
    color: colors.secondaryText,
    textAlign: "center",
    lineHeight: 23,
    marginTop: 12,
  },
  buttons: {
    width: "100%",
  },
  loginButton: {
    backgroundColor: colors.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 13,
  },
  loginText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  signupButton: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
  },
  signupText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    textAlign: "center",
    color: colors.secondaryText,
    fontSize: 12,
    marginTop: 22,
  },
});