// ChatAndCommentList.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import { initStorage, getAllMessages, getAllComments } from "./storage";

const ChatAndCommentList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initStorage().then(loadAll);
  }, []);

  const loadAll = async () => {
    setLoading(true);
    const chats = await getAllMessages();
    const comments = await getAllComments();
    // unify items with a type field
    const c1 = (chats || []).map(i => ({ type: "Chat", user: i.sender, text: i.message, timestamp: i.timestamp }));
    const c2 = (comments || []).map(i => ({ type: "Comment", user: i.user, text: i.text, timestamp: i.timestamp }));
    const merged = [...c1, ...c2];
    merged.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    setItems(merged);
    setLoading(false);
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.type}>{item.type}</Text>
      <Text style={styles.user}>{item.user}</Text>
      <Text style={styles.text}>{item.text}</Text>
      <Text style={styles.timestamp}>{new Date(item.timestamp).toLocaleString()}</Text>
    </View>
  );

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#007BFF" />;

  return (
    <FlatList
      data={items}
      keyExtractor={(item, idx) => idx.toString()}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 16 }}
      ListEmptyComponent={<Text style={styles.emptyText}>No records found.</Text>}
    />
  );
};

export default ChatAndCommentList;

const styles = StyleSheet.create({
  itemContainer: { backgroundColor: "#fff", padding: 12, borderRadius: 10, marginBottom: 10, elevation: 1 },
  type: { fontWeight: "bold", color: "#007BFF" },
  user: { fontWeight: "600", marginTop: 2 },
  text: { marginTop: 4, fontSize: 14 },
  timestamp: { marginTop: 2, fontSize: 10, color: "#555" },
  emptyText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#999" },
});