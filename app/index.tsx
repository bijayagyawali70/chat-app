import React, { useEffect, useRef, useState } from "react";
import { 
  Text, 
  TextInput, 
  View, 
  StyleSheet, 
  FlatList, 
  KeyboardAvoidingView, 
  Platform, 
  TouchableOpacity,
  SafeAreaView
} from "react-native";

export default function Index() {
  const [input, setInput] = useState<string>('');
  const [messages, setMessages] = useState<string[]>([]);

  // Keep websocket reference
  const ws = useRef<WebSocket | null>(null);

  // Connect to websocket server on mount
  useEffect(() => {
    // 10.0.2.2 is for Android Emulator to access localhost
    // For iOS Simulator, use 'localhost'
    const wsUrl = Platform.OS === 'android' ? 'ws://10.0.2.2:3000' : 'ws://localhost:3000';
    
    const socket = new WebSocket(wsUrl);
    ws.current = socket;

    socket.onopen = () => {
      console.log("Connected to websocket server!!");
    };

    socket.onmessage = (event) => {
      const msg = event.data.toString();
      console.log("Message Received: ", msg);
      setMessages((prev) => [...prev, msg]);
    };

    socket.onclose = () => {
      console.log("X Websocket disconnected..");
    };

    socket.onerror = (error) => {
      console.log("Websocket error:", error);
    };

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() !== "" && ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(input);
      setInput("");
      // Optimistically adding message can enable "Sent by me" styling,
      // but sticking to server echo for now to ensure consistency
    }
  };

  const renderItem = ({ item }: { item: string }) => {
    return (
      <View style={styles.messageBubble}>
        <Text style={styles.messageText}>{item}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      >
        <View style={styles.listContainer}>
          <FlatList
            data={messages}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={styles.listContent}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor="#888"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  keyboardView: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listContent: {
    paddingVertical: 16,
    gap: 12, // React Native 0.71+ supports gap in lists/views
  },
  messageBubble: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4, // Gives it a "bubble" feel effectively
    alignSelf: 'flex-start',
    maxWidth: '80%',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  messageText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  textInput: {
    flex: 1,
    height: 48,
    backgroundColor: '#F8F9FA',
    borderRadius: 24,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  sendButton: {
    backgroundColor: '#007AFF', // iOS Blue / Generic polished blue
    height: 48,
    width: 70,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 16,
  },
});
