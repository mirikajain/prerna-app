import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Ionicons,
  FontAwesome5,
  MaterialCommunityIcons,
  Feather,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <LinearGradient
        colors={["#6C63FF", "#7A5AF5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        {/* Login Button (top-right corner) */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/auth")}
        >
          <Ionicons name="log-in-outline" size={18} color="#fff" />
          <Text style={styles.loginText}>Login / Signup</Text>
        </TouchableOpacity>

        <Text style={styles.title}>प्रेरणा</Text>
        <Text style={styles.subtitle}>
          Empowering Education & Strengthening Communities
        </Text>
      </LinearGradient>

      {/* Scrollable content */}
      <ScrollView contentContainerStyle={styles.cardContainer}>
        {/* Student */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#EAF9FF" }]}
          onPress={() => router.push("/student")}
        >
          <FontAwesome5 name="user-graduate" size={38} color="#0077B6" />
          <Text style={styles.cardTitle}>STUDENT</Text>
          <Text style={styles.cardText}>
            Track learning, submit work & earn badges
          </Text>
        </TouchableOpacity>

        {/* Volunteer */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#E9FBE5" }]}
          onPress={() => router.push("/volunteer")}
        >
          <MaterialCommunityIcons
            name="account-group-outline"
            size={42}
            color="#388E3C"
          />
          <Text style={styles.cardTitle}>VOLUNTEER</Text>
          <Text style={styles.cardText}>
            Mark attendance, upload content & guide learners
          </Text>
        </TouchableOpacity>

        {/* Program Head */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#F3E9FF" }]}
          onPress={() => router.push("/programHead")}
        >
          <Ionicons name="analytics-outline" size={42} color="#6A1B9A" />
          <Text style={styles.cardTitle}>PROGRAM HEAD</Text>
          <Text style={styles.cardText}>
            View analytics & oversee community programs
          </Text>
        </TouchableOpacity>

        {/* Donor */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#FFF2E2" }]}
          onPress={() => router.push("/donor")}
        >
          <FontAwesome5 name="hand-holding-heart" size={40} color="#E65100" />
          <Text style={styles.cardTitle}>DONOR</Text>
          <Text style={styles.cardText}>
            Track your impact and see transparent progress
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerBtn}>
          <Feather name="home" size={24} color="#6C63FF" />
          <Text style={styles.footerText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.footerBtn}
          onPress={() => router.push("/about")}
        >
          <Ionicons
            name="information-circle-outline"
            size={24}
            color="#6C63FF"
          />
          <Text style={styles.footerText}>About</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.footerBtn}
          onPress={() => router.push("/contact")}
        >
          <Ionicons name="call-outline" size={24} color="#6C63FF" />
          <Text style={styles.footerText}>Contact</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7FAFC",
  },
  header: {
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 6,
    position: "relative",
  },
  loginButton: {
    position: "absolute",
    top: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    
  },
  loginText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 5,
    fontSize: 13,
  },
  title: {
    marginVertical:20,
    fontSize: 42,
    color: "#fff",
    fontWeight: "800",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: "#F0F0F0",
    textAlign: "center",
    marginTop: 5,
    paddingHorizontal: 30,
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingTop: 30,
    paddingBottom: 90,
  },
  card: {
    width: 160,
    height: 180,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    margin: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  cardTitle: {
    marginTop: 10,
    fontWeight: "700",
    fontSize: 15,
    color: "#222",
  },
  cardText: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 5,
    color: "#444",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    paddingVertical: 10,
    position: "absolute",
    bottom: 0,
    width: "100%",
    elevation: 8,
  },
  footerBtn: {
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#6C63FF",
    marginTop: 3,
  },
});
