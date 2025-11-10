import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome! Choose an App to Start</Text>
      <View style={styles.buttonGroup}>
        <Button title="Open ChatApp" color="#A78BFA" onPress={() => navigation.navigate('ChatApp')} />
        <Button title="Open CommentApp" color="#A78BFA" onPress={() => navigation.navigate('CommentApp')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8E1F4', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, color: '#7C3AED', textAlign: 'center' },
  buttonGroup: { width: '80%', gap: 15, justifyContent: 'space-between' },
});

