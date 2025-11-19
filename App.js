import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, ActivityIndicator, Alert } from "react-native";
import { initDatabase, registerUser, loginUser } from "./database";
import LoginScreen from "./LoginScreen";
import RegisterScreen from "./RegisterScreen";
import HomeScreen from "./HomeScreen";
import ChatListScreen from "./ChatListScreen";
import ChatScreen from "./ChatScreen";
import CommentApp from "./CommentApp";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentScreen, setCurrentScreen] = useState("login");
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      await initDatabase();
      setIsLoading(false);
    } catch (error) {
      Alert.alert("Error", "Failed to initialize database");
      setIsLoading(false);
    }
  };

  const handleLogin = async (username, password) => {
    const result = await loginUser(username, password);
    if (result.success) {
      setCurrentUser(result.user);
      setCurrentScreen("home");
      Alert.alert("Success", "Login successful!");
    } else {
      Alert.alert("Login Failed", result.error);
    }
  };

  const handleRegister = async (username, email, password) => {
    const result = await registerUser(username, email, password);
    if (result.success) {
      Alert.alert("Success", "Registration successful! Please login.", [
        { text: "OK", onPress: () => setCurrentScreen("login") },
      ]);
    } else {
      Alert.alert("Registration Failed", result.error);
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        onPress: () => {
          setCurrentUser(null);
          setCurrentScreen("login");
          setSelectedChatUser(null);
          setShowComments(false);
        },
        style: "destructive",
      },
    ]);
  };

  const handleOpenChat = () => setCurrentScreen("chatList");
  const handleSelectChatUser = (user) => {
    setSelectedChatUser(user);
    setCurrentScreen("chat");
  };
  const handleBackToHome = () => {
    setCurrentScreen("home");
    setSelectedChatUser(null);
  };
  const handleBackToChatList = () => {
    setCurrentScreen("chatList");
    setSelectedChatUser(null);
  };
  const handleOpenComments = () => setShowComments(true);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (currentUser) {
    // ✅ Show CommentApp when toggled
    if (showComments) {
      return (
        <>
          <CommentApp
            user={currentUser}                 // pass logged-in user
            onBack={() => setShowComments(false)} // back to HomeScreen
          />
          <StatusBar style="auto" />
        </>
      );
    }

    if (currentScreen === "chat" && selectedChatUser) {
      return (
        <>
          <ChatScreen
            currentUser={currentUser}
            selectedUser={selectedChatUser}
            onBack={handleBackToChatList}
          />
          <StatusBar style="auto" />
        </>
      );
    }

    if (currentScreen === "chatList") {
      return (
        <>
          <ChatListScreen
            currentUser={currentUser}
            onSelectUser={handleSelectChatUser}
            onBack={handleBackToHome}
          />
          <StatusBar style="auto" />
        </>
      );
    }

    return (
      <>
        <HomeScreen
          user={currentUser}
          onLogout={handleLogout}
          onOpenChat={handleOpenChat}
          onOpenComments={handleOpenComments}
        />
        <StatusBar style="auto" />
      </>
    );
  }

  return (
    <>
      {currentScreen === "login" ? (
        <LoginScreen
          onLogin={handleLogin}
          onNavigateToRegister={() => setCurrentScreen("register")}
        />
      ) : (
        <RegisterScreen
          onRegister={handleRegister}
          onNavigateToLogin={() => setCurrentScreen("login")}
        />
      )}
      <StatusBar style="auto" />
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
