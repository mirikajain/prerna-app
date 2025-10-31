import React, { useEffect, useRef } from "react";
import { View, Image, StyleSheet, Animated, Text } from "react-native";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Animate fade and scale
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Wait 1s, then go to home
      setTimeout(() => router.replace("/"), 1000);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoWrapper,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Image
          source={require("../assets/prerna-logo.jpg")}
          style={styles.logo}
          resizeMode="cover"
        />
      </Animated.View>

      <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>
        Empowering Education & Strengthening Communities
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FAFC",
    alignItems: "center",
    justifyContent: "center",
  },
  logoWrapper: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: "hidden", // ensures it always stays circular
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  logo: {
    width: "100%",
    height: "100%",
    borderRadius: 100, // keeps roundness if wrapping breaks
  },
  subtitle: {
    fontSize: 14,
    color: "#333",
    marginTop: 15,
    textAlign: "center",
    letterSpacing: 0.5,
  },
});

