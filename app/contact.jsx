import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ContactScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Incomplete", "Please fill out all fields before submitting.");
      return;
    }
    Alert.alert(
      "Feedback Sent",
      "Thank you for sharing your thoughts with us! We'll get back to you soon."
    );
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={["#6C63FF", "#7A5AF5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.title}>Contact Us</Text>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.subtitle}>
            We’d love to hear from you! Share your feedback, suggestions, or
            issues below.
          </Text>

          {/* Name Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#6C63FF" />
            <TextInput
              style={styles.input}
              placeholder="Your Name"
              placeholderTextColor="#888"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="email" size={20} color="#6C63FF" />
            <TextInput
              style={styles.input}
              placeholder="Your Email"
              placeholderTextColor="#888"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>

          {/* Message Input */}
          <View style={[styles.inputContainer, { alignItems: "flex-start" }]}>
            <Ionicons name="chatbox-outline" size={20} color="#6C63FF" style={{ marginTop: 10 }} />
            <TextInput
              style={[styles.input, { height: 120, textAlignVertical: "top" }]}
              placeholder="Your Feedback or Issue"
              placeholderTextColor="#888"
              value={message}
              onChangeText={setMessage}
              multiline
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <LinearGradient
              colors={["#6C63FF", "#7A5AF5"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.submitGradient}
            >
              <Text style={styles.submitText}>Submit</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Foundation Info */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Reach Us</Text>
            <View style={styles.infoRow}>
              <Ionicons name="call-outline" size={20} color="#6C63FF" />
              <Text style={styles.infoText}>+91 98765 43210</Text>
            </View>
            <View style={styles.infoRow}>
              <MaterialIcons name="email" size={20} color="#6C63FF" />
              <Text style={styles.infoText}>contact@prernafoundation.org</Text>
            </View>
          </View>

          {/* Back Button */}
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color="#fff" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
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
  container: {
    padding: 20,
  },
  subtitle: {
    fontSize: 15,
    color: "#444",
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginVertical: 8,
    elevation: 2,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    fontSize: 14,
    color: "#333",
  },
  submitBtn: {
    marginTop: 20,
    alignSelf: "center",
    borderRadius: 30,
    overflow: "hidden",
  },
  submitGradient: {
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  submitText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
  },
  infoSection: {
    marginTop: 35,
    backgroundColor: "#EDEAFF",
    borderRadius: 16,
    padding: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#6C63FF",
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  infoText: {
    marginLeft: 10,
    color: "#333",
    fontSize: 15,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6C63FF",
    marginTop: 30,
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


