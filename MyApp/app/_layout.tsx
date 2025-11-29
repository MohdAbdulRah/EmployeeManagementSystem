// app/_layout.tsx
import { Stack, useSegments, useRouter } from 'expo-router';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

function RootLayoutNav() {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inLogin = segments[0] === '(login)';
    const inMain = segments[0] === '(main)';

    if (!user && !inLogin) {
      router.replace('/(login)');
    } else if (user && inLogin) {
      router.replace('/(main)');
    }
  }, [user, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Main App Group */}
      <Stack.Screen name="(main)" options={{ headerShown: false }} />
      
      {/* Login Group */}
      <Stack.Screen name="(login)" options={{ headerShown: false }} />
      
      {/* Optional: fallback */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}