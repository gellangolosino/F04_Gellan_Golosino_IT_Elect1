import * as SQLite from "expo-sqlite";

// Open DB
const db = SQLite.openDatabaseSync("chat_app.db");

// Initialize tables
export const initDB = async () => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      email TEXT UNIQUE,
      password TEXT
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_id INTEGER,
      receiver_id INTEGER,
      message TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      seen INTEGER DEFAULT 0
    );
  `);
};

/* ===========================
    USER FUNCTIONS
=========================== */

// Register user
export const registerUser = async (username, email, password) => {
  try {
    await db.runAsync(
      `INSERT INTO users (username, email, password) VALUES (?, ?, ?)`,
      [username, email, password]
    );
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
};

// Login user
export const loginUser = async (email, password) => {
  const user = await db.getFirstAsync(
    `SELECT * FROM users WHERE email = ? AND password = ?`,
    [email, password]
  );
  return user || null;
};

// Get chat users except current
export const getChatUsers = async (currentUserId) => {
  return await db.getAllAsync(
    `SELECT * FROM users WHERE id != ? ORDER BY username ASC`,
    [currentUserId]
  );
};

/* ===========================
    CHAT FEATURES
=========================== */

// Send message
export const sendMessage = async (sender_id, receiver_id, message) => {
  try {
    await db.runAsync(
      `INSERT INTO messages (sender_id, receiver_id, message) VALUES (?, ?, ?)`,
      [sender_id, receiver_id, message]
    );
    return { success: true };
  } catch (error) {
    return { success: false };
  }
};

// Get messages between two users
export const getMessages = async (user1, user2) => {
  return await db.getAllAsync(
    `
    SELECT * FROM messages
    WHERE (sender_id = ? AND receiver_id = ?)
       OR (sender_id = ? AND receiver_id = ?)
    ORDER BY created_at ASC
  `,
    [user1, user2, user2, user1]
  );
};

// Count unread messages
export const getUnreadCount = async (userId) => {
  const result = await db.getFirstAsync(
    `SELECT COUNT(*) as count FROM messages WHERE receiver_id = ? AND seen = 0`,
    [userId]
  );
  return result?.count || 0;
};

// Mark messages as read
export const markMessagesAsRead = async (sender, receiver) => {
  await db.runAsync(
    `UPDATE messages SET seen = 1 WHERE sender_id = ? AND receiver_id = ?`,
    [sender, receiver]
  );
};
