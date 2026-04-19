import { router } from "expo-router";
import { JSX } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MOCK_CHANNELS = [
  { id: "1", name: "General Chat", description: "Talk about anything!" },
  { id: "2", name: "Announcements", description: "Important updates" },
  { id: "3", name: "Tech Support", description: "Get help with issues" },
];

export default function ChannelsScreen(): JSX.Element {
  const renderItem = ({ item }: { item: typeof MOCK_CHANNELS[0] }) => (
    <TouchableOpacity
      style={styles.channelItem}
      onPress={() => router.push("/(app)/chat")}
    >
      <View style={styles.channelIcon}>
        <Text style={styles.channelIconText}>#</Text>
      </View>
      <View style={styles.channelInfo}>
        <Text style={styles.channelName}>{item.name}</Text>
        <Text style={styles.channelDesc}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_CHANNELS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  list: {
    padding: 16,
    gap: 12,
  },
  channelItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  channelIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E5F1FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  channelIconText: {
    fontSize: 20,
    color: "#007AFF",
    fontWeight: "bold",
  },
  channelInfo: {
    flex: 1,
  },
  channelName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  channelDesc: {
    fontSize: 14,
    color: "#666",
  },
});
