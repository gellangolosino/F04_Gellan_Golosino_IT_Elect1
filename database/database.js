import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('mydatabase.db');

// Initialize DB with users table
export const initDB = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
      );`
    );
  });
};

export const getDB = () => db;
