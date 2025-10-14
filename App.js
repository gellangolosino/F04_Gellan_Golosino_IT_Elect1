import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import ChatApp from './ChatApp';
import CommentApp from './CommentApp';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ChatApp" component={ChatApp} />
        <Stack.Screen name="CommentApp" component={CommentApp} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}