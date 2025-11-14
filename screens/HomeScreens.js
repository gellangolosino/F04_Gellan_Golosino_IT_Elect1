import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ route, navigation }) {
  const { loggedUser } = route.params || {};

  const AppButton = ({ title, onPress }) => (
    <TouchableOpacity style={styles.appButton} onPress={onPress}>
      <Text style={styles.appButtonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome {loggedUser?.firstName || 'User'} 👋</Text>

      {/* UserList Button */}
      <AppButton
        title="View Users"
        onPress={() => navigation.navigate('UserList')}
      />
   

      {/* Other App Buttons */}
      <AppButton
        title="Open ChatApp"
        onPress={() => navigation.navigate('ChatApp')}
      />
      <AppButton
        title="Open CommentApp"
        onPress={() => navigation.navigate('CommentApp')}
      />
       <AppButton
        title="Chat"
        onPress={() => navigation.navigate('ChatandCommentList')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8E1F4',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7C3AED',
    marginBottom: 30,
    textAlign: 'center',
  },
  appButton: {
    backgroundColor: '#A78BFA',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#C084FC',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  appButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
