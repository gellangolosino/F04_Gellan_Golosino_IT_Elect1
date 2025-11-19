import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  Image,
  ScrollView,
} from "react-native";

const HomeScreen = ({ user, onLogout, onOpenChat, onOpenComments }) => {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔝 Top bar with About button */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => setShowAbout(true)}>
          <Text style={styles.aboutButton}>About</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.avatarEmoji}>👤</Text>
          <Text style={styles.welcomeText}>Welcome!</Text>
          <Text style={styles.usernameText}>{user.username}</Text>
        </View>

        {/* User Info */}
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>👨‍💻 Username:</Text>
            <Text style={styles.value}>{user.username}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>📧 Email:</Text>
            <Text style={styles.value}>{user.email}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>🆔 User ID:</Text>
            <Text style={styles.value}>{user.id}</Text>
          </View>
        </View>

        {/* 💬 Comments Button */}
        <TouchableOpacity style={styles.commentButton} onPress={onOpenComments}>
          <Text style={styles.commentButtonText}>💬 Comments 😃</Text>
        </TouchableOpacity>

        {/* Chat Button */}
        <TouchableOpacity style={styles.chatButton} onPress={onOpenChat}>
          <Text style={styles.chatButtonText}>💜 Open Chat 💌</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutButtonText}>🚪 Logout 🔒</Text>
        </TouchableOpacity>
      </View>

      {/* 📌 About Modal */}
      <Modal visible={showAbout} animationType="slide">
        <ScrollView contentContainerStyle={styles.aboutContainer}>
          <View style={styles.aboutCard}>
            <Text style={styles.aboutTitle}>👤 Gellan D. Golosino</Text>
            <Image
              source={require("./assets/user.jpeg")} // replace with your actual image
              style={styles.aboutImage}
            />

            <View style={styles.aboutSection}>
              <Text style={styles.aboutLabel}>Bio</Text>
              <Text style={styles.aboutText}>
                📝 She is tossed by the wave but doesn’t sink.
              </Text>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutLabel}>Date of Birth</Text>
              <Text style={styles.aboutText}>🎂 August 4, 2005</Text>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutLabel}>Hobbies</Text>
              <Text style={styles.aboutText}>
                🎮 Cramming, Procrastinating, Manifesting
              </Text>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutLabel}>Favorite Color</Text>
              <Text style={styles.aboutText}>🎨 Purple, Black</Text>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutLabel}>Favorite Book</Text>
              <Text style={styles.aboutText}>
                📚 Anything that is not  academic-related
              </Text>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutLabel}>Location</Text>
              <Text style={styles.aboutText}>📍 San Francisco, Ubay, Bohol</Text>
            </View>

            <View style={styles.aboutSection}>
              <Text style={styles.aboutLabel}>Philosophy</Text>
              <Text style={styles.aboutText}>
                💡 Clarity, simplicity, and humor in every interface
              </Text>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowAbout(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8bbd0" },
  topBar: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 15,
    backgroundColor: "#d81b60",
  },
  aboutButton: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  content: { flex: 1, padding: 20, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 40 },
  avatarEmoji: { fontSize: 60, marginBottom: 10 },
  welcomeText: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#6a1b9a",
    marginBottom: 5,
  },
  usernameText: { fontSize: 24, color: "#d81b60", fontWeight: "600" },
  infoContainer: {
    backgroundColor: "#f3e5f5",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    shadowColor: "#ab47bc",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e1bee7",
  },
  label: { fontSize: 16, color: "#666", fontWeight: "500" },
  value: { fontSize: 16, color: "#4a148c", fontWeight: "600" },

  commentButton: {
    backgroundColor: "#3949ab",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#3949ab",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  commentButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  chatButton: {
    backgroundColor: "#8e24aa",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#8e24aa",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  chatButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  logoutButton: {
    backgroundColor: "#d81b60",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#d81b60",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  // About Modal Styles
  aboutContainer: {
    flexGrow: 1,
    padding: 30,
    backgroundColor: "#f3e5f5",
    alignItems: "center",
    justifyContent: "center",
  },
  aboutCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  aboutTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#6a1b9a",
    textAlign: "center",
    marginBottom: 20,
  },
  aboutImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: "#d1c4e9",
    alignSelf: "center",
    marginBottom: 20,
  },
  aboutSection: {
    marginBottom: 15,
  },
  aboutLabel: {
    fontSize: 14,
    color: "#888",
    marginBottom: 4,
    textTransform: "uppercase",
    fontWeight: "600",
  },
  aboutText: {
    fontSize: 16,
    color: "#4a148c",
    textAlign: "center",
    fontWeight: "500",
  },
  closeButton: {
    backgroundColor: "#d81b60",
    padding: 12,
    borderRadius: 10,
    marginTop: 30,
    alignSelf: "center",
    width: "60%",
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});

export default HomeScreen;
