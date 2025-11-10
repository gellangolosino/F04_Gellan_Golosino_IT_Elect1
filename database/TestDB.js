import * as SQLite from 'expo-sqlite';

// Just to check if SQLite module is working
console.log('SQLite module:', SQLite);

// Open (or create) database
const db = SQLite.openDatabase('test.db');

// Create a table for testing
db.transaction(tx => {
  tx.executeSql(
    'CREATE TABLE IF NOT EXISTS test (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT);',
    [],
    () => console.log('Table created successfully!'),
    (_, err) => console.log('Error creating table:', err)
  );
});

export default db;
