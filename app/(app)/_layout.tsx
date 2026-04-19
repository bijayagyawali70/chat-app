import { Tabs } from "expo-router";
import { JSX } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function AppLayout(): JSX.Element {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: "#007AFF",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Channels",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubbles-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      {/* Hide the single chat room screen from tabs */}
      <Tabs.Screen
        name="chat"
        options={{
          href: null,
          headerShown: false, // In chat.tsx, there's a custom header building
        }}
      />
    </Tabs>
  );
}
