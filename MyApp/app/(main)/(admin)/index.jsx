// screens/AddUserScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons"; // ← Back arrow icon
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router"; // ← For Expo Router (recommended)
import FloatingInput from "../../../components/FloatingInput";

const BACKEND_URL =
  "https://nontrailing-multiphase-lida.ngrok-free.dev/api/admin/add-user";

const AddUserScreen = () => {
  const router = useRouter(); // ← Expo Router
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [position, setPosition] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const token = await AsyncStorage.getItem("userToken");
    if (!token) {
      Alert.alert("Session Expired", "Please log in again.");
      return;
    }

    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Required", "Name, Email, and Password are mandatory.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        BACKEND_URL,
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password: password.trim(),
          position: position.trim() || "Staff",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
            "ngrok-skip-browser-warning": "69420",
          },
          timeout: 15000,
        }
      );

      if (response.data?.user) {
        Alert.alert("Success", response.data.message || "User created!");
        setName("");
        setEmail("");
        setPassword("");
        setPosition("");
      }
    } catch (err) {
      Alert.alert(
        "Error",
        err.response?.data?.message || err.message || "Failed to create user."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#f0f4ff", "#e0e7ff", "#c7d2fe"]}
        style={StyleSheet.absoluteFill}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Back Button + Header */}
          <View style={styles.headerSection}>
  {/* Back Button – Top Left */}
  <TouchableOpacity
    style={styles.backButton}
    onPress={() => router.back()}
    activeOpacity={0.7}
  >
    <LinearGradient
      colors={["rgba(255,255,255,0.95)", "rgba(240,244,255,0.85)"]}
      style={styles.backButtonGradient}
    >
      <Ionicons name="arrow-back" size={moderateScale(26)} color="#1e293b" />
    </LinearGradient>
  </TouchableOpacity>

  {/* Title & Subtitle – Below the back button */}
  <View style={styles.titleContainer}>
    <Text style={styles.header}>Create New User</Text>
    <Text style={styles.subHeader}>Add team members with secure access</Text>
  </View>
</View>

          {/* Rest of your form */}
          <View style={styles.card}>
            <LinearGradient
              colors={["rgba(255,255,255,0.95)", "rgba(250,252,255,0.9)"]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.cardContent}>
              <FloatingInput label="Full Name" value={name} onChangeText={setName} placeholder="John Doe" />
              <FloatingInput
                label="Email Address"
                value={email}
                onChangeText={setEmail}
                placeholder="john@company.com"
                keyboardType="email-address"
              />
              <FloatingInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                secureTextEntry
              />
              <FloatingInput
                label="Position (Optional)"
                value={position}
                onChangeText={setPosition}
                placeholder="e.g. Senior Developer"
              />

              <TouchableOpacity
                style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
                onPress={handleSubmit}
                disabled={loading}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={
                    loading
                      ? ["#94a3b8", "#64748b"]
                      : ["#2563eb", "#3b82f6", "#1d4ed8"]
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradientBtn}
                >
                  {loading ? (
                    <ActivityIndicator color="#fff" size="small" />
                  ) : (
                    <Text style={styles.submitBtnText}>Create User Account</Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddUserScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(50),
  },
  headerSection: {
  marginBottom: verticalScale(32),
  paddingTop: verticalScale(10), // Gives breathing room from status bar
},

backButton: {
  alignSelf: "flex-start",
  width: moderateScale(52),
  height: moderateScale(52),
  borderRadius: moderateScale(18),
  overflow: "hidden",
  marginBottom: verticalScale(16),
  shadowColor: "#000",
  shadowOpacity: 0.12,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 10,
},
backButtonGradient: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
},

titleContainer: {
  alignSelf: "stretch",
},

header: {
  fontSize: moderateScale(34),
  fontWeight: "800",
  color: "#1e293b",
  letterSpacing: -0.8,
  marginBottom: verticalScale(6),
},

subHeader: {
  fontSize: moderateScale(16),
  color: "#64748b",
  lineHeight: moderateScale(24),
},
  card: {
    borderRadius: moderateScale(28),
    overflow: "hidden",
    shadowColor: "#3b82f6",
    shadowOpacity: 0.25,
    shadowRadius: moderateScale(25),
    elevation: 24,
  },
  cardContent: {
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: moderateScale(28),
    borderRadius: moderateScale(28),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
  },
  submitBtn: {
    marginTop: verticalScale(16),
    borderRadius: moderateScale(20),
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 16,
  },
  submitBtnDisabled: { opacity: 0.75 },
  gradientBtn: {
    paddingVertical: verticalScale(18),
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtnText: {
    color: "#ffffff",
    fontSize: moderateScale(17),
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});