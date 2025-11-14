import * as SQLite from 'expo-sqlite';

// open or create database
export const db = SQLite.openDatabase('users.db');

// initialize database
export const initDatabase = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
      );`,
      [],
      () => console.log('✅ Database initialized'),
      (_, err) => console.log('❌ DB Error:', err)
    );
  });
};

// register a new user
export const registerUser = (username, password, onSuccess, onError) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, password],
      (_, result) => onSuccess(result),
      (_, err) => onError(err)
    );
  });
};

// check login credentials
export const checkUser = (username, password, onSuccess, onError) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password],
      (_, result) => onSuccess(result),
      (_, err) => onError(err)
    );
  });
};
