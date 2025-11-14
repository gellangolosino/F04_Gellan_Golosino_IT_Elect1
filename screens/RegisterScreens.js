import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { Ionicons } from '@expo/vector-icons'; // For eye icon

const db = SQLite.openDatabaseSync('users.db');

export default function RegisterScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Toggle state

  useEffect(() => {
    db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstName TEXT,
        lastName TEXT,
        phone TEXT,
        username TEXT UNIQUE,
        password TEXT
      );
    `);
  }, []);

  const handleRegister = async () => {
    if (!firstName || !lastName || !phone || !username || !password) {
      alert('Please fill out all fields');
      return;
    }

    try {
      await db.runAsync(
        'INSERT INTO users (firstName, lastName, phone, username, password) VALUES (?, ?, ?, ?, ?);',
        [firstName, lastName, phone, username, password]
      );
      alert('✅ Registration successful!');
      navigation.navigate('Login');
    } catch (err) {
      alert('⚠️ Username already exists!');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Register</Text>

        <TextInput
          placeholder="First Name"
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
        />
        <TextInput
          placeholder="Last Name"
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
        />
        <TextInput
          placeholder="Phone Number"
          style={styles.input}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <TextInput
          placeholder="Username"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        {/* Password with toggle eye */}
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Password"
            style={[styles.input, { flex: 1 }]}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            <Ionicons name={showPassword ? 'eye' : 'eye-off'} size={24} color="#7C3AED" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>REGISTER</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, justifyContent: 'center', backgroundColor: '#F8E1F4' },
  container: { marginHorizontal: 20, padding: 30, backgroundColor: '#E9D5FF', borderRadius: 20, elevation: 8 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#7C3AED', marginBottom: 25, textAlign: 'center' },
  input: { backgroundColor: '#fff', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 15, fontSize: 16, marginBottom: 15, borderWidth: 1, borderColor: '#D8B4FE' },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  eyeIcon: { paddingHorizontal: 10 },
  button: { backgroundColor: '#A78BFA', paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginTop: 5 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  link: { marginTop: 15, color: '#7C3AED', fontSize: 16, textAlign: 'center', textDecorationLine: 'underline' },
});
