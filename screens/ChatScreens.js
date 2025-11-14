// ChatScreen.js
import React, { useEffect, useState, useRef } from "react";
import {
  SafeAreaView,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { initStorage, addMessage, getMessagesBetween } from "./storage";

const ChatBubble = ({ text, isMe, timestamp }) => (
  <View
    style={[
      styles.bubbleContainer,
      isMe ? styles.myBubbleContainer : styles.theirBubbleContainer,
    ]}
  >
    <View style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}>
      <Text style={isMe ? styles.myText : styles.theirText}>{text}</Text>
      <Text style={styles.timestamp}>{timestamp}</Text>
    </View>
  </View>
);

const ChatScreen = ({ route }) => {
  const { userName } = route.params; // the intended receiver
  const currentUser = "Gellan"; // you as sender
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const flatRef = useRef();

  useEffect(() => {
    (async () => {
      await initStorage();
      await loadMessages();
    })();
  }, []);

  useEffect(() => {
    setTimeout(() => {
      flatRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const loadMessages = async () => {
    // Only load messages between YOU and the selected user
    const data = await getMessagesBetween(currentUser, userName);
    setMessages(data);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const timestamp = new Date().toLocaleTimeString();

    // Store message only for this user pair
    await addMessage({
      sender: currentUser,
      receiver: userName,
      message: input.trim(),
      timestamp,
    });

    setInput("");
    await loadMessages();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={90}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <Text style={styles.userName}>{userName}</Text>
        </View>

        <FlatList
          ref={flatRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatBubble
              text={item.message}
              isMe={item.sender === currentUser}
              timestamp={item.timestamp}
            />
          )}
          contentContainerStyle={styles.messagesContainer}
        />

        <View style={styles.inputContainer}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor="#fff"
            style={styles.input}
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3e8ff" },
  header: { padding: 16, backgroundColor: "#a855f7", alignItems: "center" },
  userName: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  messagesContainer: { padding: 16, paddingBottom: 24 },
  bubbleContainer: { marginBottom: 12, flexDirection: "row" },
  myBubbleContainer: { justifyContent: "flex-end" },
  theirBubbleContainer: { justifyContent: "flex-start" },
  bubble: { maxWidth: "80%", padding: 12, borderRadius: 18 },
  myBubble: { backgroundColor: "#d8b4fe", borderBottomRightRadius: 4 },
  theirBubble: { backgroundColor: "#f9a8d4", borderBottomLeftRadius: 4 },
  myText: { color: "#4c1d95", fontSize: 15 },
  theirText: { color: "#831843", fontSize: 15 },
  timestamp: { fontSize: 10, opacity: 0.7, marginTop: 4 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    backgroundColor: "#a855f7",
  },
  input: {
    flex: 1,
    backgroundColor: "#d8b4fe",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: "#4c1d95",
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: "#f9a8d4",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  sendButtonText: { color: "#831843", fontWeight: "bold" },
});

