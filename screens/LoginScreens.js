import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { Ionicons } from '@expo/vector-icons'; // For eye icon

const db = SQLite.openDatabaseSync('users.db');

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Toggle state

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Please fill out all fields');
      return;
    }

    const user = await db.getFirstAsync(
      'SELECT * FROM users WHERE username = ? AND password = ?;',
      [username, password]
    );

    if (user) {
      navigation.navigate('Home', { loggedUser: user });
    } else {
      alert('❌ Invalid credentials!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          style={[styles.input, { flex: 1 }]}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
          <Ionicons name={showPassword ? 'eye' : 'eye-off'} size={24} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Don’t have an account? Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#F8E1F4' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#7C3AED', marginBottom: 25, textAlign: 'center' },
  input: { backgroundColor: '#fff', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 15, fontSize: 16, marginBottom: 15, borderWidth: 1, borderColor: '#D8B4FE' },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  eyeIcon: { paddingHorizontal: 10 },
  button: { backgroundColor: '#A78BFA', paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginTop: 5 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  link: { marginTop: 15, color: '#7C3AED', fontSize: 16, textAlign: 'center', textDecorationLine: 'underline' },
});


