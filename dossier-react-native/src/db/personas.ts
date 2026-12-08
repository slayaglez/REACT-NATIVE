// Práctica 32. Acceso a datos de la tabla personas (expo-sqlite)
import * as SQLite from 'expo-sqlite';

export type Persona = { id: number; nombre: string };


export async function abrirDb() {
  const db = await SQLite.openDatabaseAsync('dossier.db');
  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS personas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
    );
  `);
  return db;
}

export async function guardarPersona(nombre: string) {
  const db = await abrirDb();
  const resultado = await db.runAsync('INSERT INTO personas (nombre) VALUES (?)', nombre);
  return resultado.lastInsertRowId;
}

export async function listarPersonas(): Promise<Persona[]> {
  const db = await abrirDb();
  const personas = await db.getAllAsync<Persona>('SELECT * FROM personas');
  return personas;
}
