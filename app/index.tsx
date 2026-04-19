import { ActivityIndicator, View } from "react-native";
import { JSX } from "react";

export default function Index(): JSX.Element {
  // Authentication routing is handled by app/_layout.tsx
  // This screen is just a placeholder while the routing determines where to go
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" }}>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
}
