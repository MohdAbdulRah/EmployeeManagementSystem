
// app/_layout.jsx
import { Stack } from "expo-router";
import { AppState } from "react-native";
import { useEffect, useState } from "react";
import { View, Text, Alert, Linking, Platform } from "react-native";
import * as Location from "expo-location";
import { Button, ActivityIndicator } from "react-native";

export default function RootLayout() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  const checkAndRequestLocation = async () => {
    try {
      // Step 1: Check if location services are enabled
      const providerStatus = await Location.getProviderStatusAsync();
      
      if (!providerStatus.locationServicesEnabled) {
        Alert.alert(
          "Location Services Disabled",
          "Please enable location services to use this app.",
          [
            { text: "Cancel", style: "cancel" },
            { text: "Open Settings", onPress: () => Linking.openSettings() },
          ]
        );
        setHasPermission(false);
        return;
      }

      // Step 2: Request permission
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === "granted") {
        setHasPermission(true);
      } else {
        Alert.alert(
          "Permission Required",
          "Location access is needed to clock in/out accurately.",
          [
            { text: "Cancel", style: "cancel" },
            { text: "Open Settings", onPress: () => Linking.openSettings() },
          ]
        );
        setHasPermission(false);
      }
    } catch (err) {
      console.warn(err);
      setHasPermission(false);
    }
  };

  useEffect(() => {
    checkAndRequestLocation();
  }, []);

  // Listen for when user comes back from settings
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        checkAndRequestLocation();
      }
    });

    return () => subscription?.remove();
  }, []);

  if (hasPermission === null) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f8fafc" }}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ marginTop: 16, fontSize: 16, color: "#64748b" }}>
          Checking location access...
        </Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 32, backgroundColor: "#f8fafc" }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 16 }}>
          Location Access Required
        </Text>
        <Text style={{ fontSize: 16, textAlign: "center", color: "#64748b", marginBottom: 32, lineHeight: 24 }}>
          This app needs your location to accurately record attendance and clock-in time.
        </Text>

        <Button title="Enable Location" onPress={checkAndRequestLocation} color="#3b82f6" />

        <Text style={{ marginTop: 24, color: "#94a3b8", fontSize: 14 }}>
          You can always change this in Settings
        </Text>
      </View>
    );
  }

  // Permission granted → Show main app
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}