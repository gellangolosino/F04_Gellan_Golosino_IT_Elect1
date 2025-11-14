// UserList.js
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import * as SQLite from 'expo-sqlite';

let db;

const UserList = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadUsers = async () => {
    try {
      setIsLoading(true);

      // Open database asynchronously
      db = await SQLite.openDatabaseAsync('users.db');

      // Create table if it doesn't exist
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          firstName TEXT,
          lastName TEXT,
          email TEXT,
          phone TEXT,
          password TEXT
        );
      `);

      // Get all users
      const results = await db.getAllAsync('SELECT * FROM users ORDER BY id DESC');
      setUsers(results);
    } catch (err) {
      console.error('Load Users Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  if (isLoading) {
    return (
      <View style={[styles.center, { flex: 1, backgroundColor: '#F8E1F4' }]}>
        <ActivityIndicator size="large" color="#A78BFA" />
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("ChatScreens", { user: item, currentUser: "Gellan" })}
    >
      <Text style={styles.name}>{item.firstName} {item.lastName}</Text>
      <Text style={styles.email}>{item.email}</Text>
      <Text style={styles.phone}>{item.phone}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Registered Users</Text>
      <FlatList
        data={users}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={loadUsers} colors={['#A78BFA']} />}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.emptyText}>No registered users found.</Text>}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8E1F4', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#7C3AED', textAlign: 'center', marginBottom: 20 },
  card: { 
    backgroundColor: '#E9D5FF', 
    padding: 15, 
    borderRadius: 15, 
    marginBottom: 12, 
    shadowColor: '#C084FC', 
    shadowOffset: { width: 0, height: 5 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 10, 
    elevation: 5 
  },
  name: { fontWeight: 'bold', fontSize: 16, color: '#7C3AED' },
  email: { color: '#555', marginTop: 3 },
  phone: { color: '#777', marginTop: 2 },
  emptyText: { textAlign: 'center', marginTop: 20, fontStyle: 'italic', color: '#666' },
  center: { justifyContent: 'center', alignItems: 'center' },
});

export default UserList;
