import { store, useAppDispatch, useAppSelector } from "@/store";
import { initializeAuth } from "@/store/slices/authSlice";
import { Slot, useRouter, useSegments } from "expo-router";
import { JSX, useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";

function AuthGate(): JSX.Element {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    dispatch(initializeAuth());
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const inAuthGroup = segments[0] === "(auth)";
    const inAppGroup = segments[0] === "(app)";

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && !inAppGroup) {
      router.replace("/(app)");
    }
  }, [isAuthenticated, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return <Slot />;
}

export default function RootLayout(): JSX.Element {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AuthGate />
      </SafeAreaProvider>
    </Provider>
  );
}
