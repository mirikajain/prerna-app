import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function AboutScreen() {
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
        <Text style={styles.title}>About प्रेरणा</Text>
      </LinearGradient>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.sectionTitle}>About the App</Text>
        <Text style={styles.paragraph}>
          प्रेरणा (Prerna) is a community-driven educational platform designed to
          bridge the learning gap for underprivileged students. It connects
          learners, volunteers, program heads, and donors in one digital space
          to make education accessible, transparent, and impactful.
        </Text>

        <Text style={styles.paragraph}>
          The app empowers students to continue their learning journey, enables
          volunteers to mentor and track progress, and allows donors and
          organizers to see the real-world outcomes of their contributions.
        </Text>

        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.paragraph}>
          To empower communities through inclusive education and collective
          participation — ensuring that every learner has equal access to
          knowledge, mentorship, and growth opportunities.
        </Text>

        <Text style={styles.sectionTitle}>Our Vision</Text>
        <Text style={styles.paragraph}>
          A future where technology bridges social divides — fostering learning,
          collaboration, and hope in every corner of society.
        </Text>

        <Text style={styles.sectionTitle}>Founders</Text>
        <View style={styles.foundersBox}>
          <Text style={styles.founderNames}>Mirika Jain & Kavya Garg</Text>
        </View>
        <Text style={styles.founderNote}>
          The visionaries behind Prerna — dedicated to using technology for
          education, inclusion, and social change.
        </Text>

        {/* Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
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
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "800",
  },
  contentContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6C63FF",
    marginTop: 20,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
  },
  foundersBox: {
    marginTop: 10,
    backgroundColor: "#EDEAFF",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    elevation: 2,
  },
  founderNames: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4A3FFF",
    textAlign: "center",
  },
  founderNote: {
    textAlign: "center",
    color: "#555",
    fontSize: 13,
    marginTop: 8,
    paddingHorizontal: 20,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6C63FF",
    marginTop: 40,
    marginBottom: 50,
    paddingVertical: 10,
    borderRadius: 30,
    alignSelf: "center",
    width: 140,
    elevation: 3,
  },
  backText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
});
