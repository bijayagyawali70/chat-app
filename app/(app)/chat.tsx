import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { JSX, useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // ← updated import
import {
  connectWebSocket,
  disconnectWebSocket,
  sendMessage,
} from "../../services/socket";
import { useAppDispatch, useAppSelector } from "../../store";
import { Message, WSMessage } from "../../types";

export default function ChatScreen(): JSX.Element {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [connected, setConnected] = useState(false);
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const flatListRef = useRef<FlatList<Message>>(null);
  const hasConnected = useRef(false); // ← prevent double connect

  useEffect(() => {
    if (hasConnected.current) return; // ← skip if already connected
    hasConnected.current = true;

    connectWebSocket({
      onOpen: () => {
        console.log("Connected to websocket server!!");
        setConnected(true);
      },
      onClose: () => {
        console.log("X Websocket disconnected..");
        setConnected(false);
      },
      onMessage: (data: WSMessage) => {
        if (data.type === "history" && data.messages) {
          setMessages(data.messages);
        } else if (data.type === "message" && data.text && data.username) {
          setMessages((prev) => [
            ...prev,
            {
              text: data.text!,
              username: data.username!,
              timeStamp: data.timeStamp ?? new Date().toISOString(),
            },
          ]);
        }
      },
    });

    return () => {
      hasConnected.current = false;
      disconnectWebSocket();
    };
  }, []); // ← empty deps, runs once only

  const handleSend = (): void => {
    if (!inputText.trim() || !connected) return;
    sendMessage(inputText.trim());
    setInputText("");
  };

  const renderMessage = ({ item }: { item: Message }): JSX.Element => {
    const isMe = item.username === user?.username;
    return (
      <View
        style={[
          styles.bubbleWrapper,
          isMe ? styles.myWrapper : styles.theirWrapper,
        ]}
      >
        {!isMe && <Text style={styles.senderName}>{item.username}</Text>}
        <View
          style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}
        >
          <Text style={[styles.msgText, isMe && styles.myMsgText]}>
            {item.text}
          </Text>
        </View>
        <Text style={styles.timestamp}>
          {new Date(item.timeStamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Chat Room</Text>
          <Text style={styles.headerStatus}>
            {connected ? "🟢 Connected" : "🔴 Disconnected"}
          </Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderMessage}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder={connected ? "Type a message..." : "Connecting..."}
            placeholderTextColor="#999"
            editable={connected}
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !connected && styles.sendBtnDisabled]}
            onPress={handleSend}
            disabled={!connected}
          >
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backBtn: { padding: 4 },
  headerCenter: { alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  headerStatus: { fontSize: 12, color: "#666", marginTop: 2 },
  messageList: { padding: 16, gap: 8 },
  bubbleWrapper: { maxWidth: "75%", marginBottom: 8 },
  myWrapper: { alignSelf: "flex-end", alignItems: "flex-end" },
  theirWrapper: { alignSelf: "flex-start", alignItems: "flex-start" },
  senderName: { fontSize: 12, color: "#666", marginBottom: 2, marginLeft: 4 },
  bubble: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  myBubble: { backgroundColor: "#007AFF", borderBottomRightRadius: 4 },
  theirBubble: { backgroundColor: "#fff", borderBottomLeftRadius: 4 },
  msgText: { fontSize: 16, color: "#1a1a1a" },
  myMsgText: { color: "#fff" },
  timestamp: { fontSize: 10, color: "#999", marginTop: 2, marginHorizontal: 4 },
  inputRow: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  sendBtn: {
    backgroundColor: "#007AFF",
    borderRadius: 24,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  sendBtnDisabled: { backgroundColor: "#ccc" },
  sendText: { color: "#fff", fontWeight: "600" },
});
