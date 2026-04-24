import * as SQLite from 'expo-sqlite';

let database;

export const iniciarDB = async () => {
  database = await SQLite.openDatabaseAsync('habitos.db');

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      completed INTEGER
    );

    CREATE TABLE IF NOT EXISTS preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      theme TEXT,
      showAlerts INTEGER,
      sortBy TEXT
    );
  `);
};

export const obtenerHabitos = async () => {
  const resultado = await database.getAllAsync('SELECT * FROM habits');
  return resultado;
};

export const agregarHabito = async (name) => {
  await database.runAsync(
    'INSERT INTO habits (name, completed) VALUES (?, 0)',
    [name]
  );
};

export const cambiarEstado = async (id, completed) => {
  await database.runAsync(
    'UPDATE habits SET completed = ? WHERE id = ?',
    [completed, id]
  );
};

export const eliminarHabito = async (id) => {
  await database.runAsync(
    'DELETE FROM habits WHERE id = ?',
    [id]
  );
};

export const obtenerPreferencias = async () => {
  return await database.getFirstAsync(
    'SELECT * FROM preferences LIMIT 1'
  );
};

export const guardarPreferencia = async (
  theme,
  showAlerts,
  sortBy
) => {
  await database.runAsync(
    `INSERT OR REPLACE INTO preferences 
     (id, theme, showAlerts, sortBy) 
     VALUES (1, ?, ?, ?)`,
    [theme, showAlerts, sortBy]
  );
};