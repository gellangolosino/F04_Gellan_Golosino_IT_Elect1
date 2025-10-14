import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome! Choose an App to Start</Text>
      <View style={styles.buttonGroup}>
        <Button title="Open ChatApp" onPress={() => navigation.navigate('ChatApp')} />
        <Button title="Open CommentApp" onPress={() => navigation.navigate('CommentApp')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonGroup: {
    gap: 15,
  },
});