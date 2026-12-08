// Práctica 34. Acceso a datos de la tienda (expo-sqlite)
import * as SQLite from 'expo-sqlite';

// descontinuado se guarda como 0/1
export type Producto = { id: number; nombre: string; precio: number; stock: number; descontinuado: number };

export type Filtros = { texto: string; min: string; max: string; ordenarPorNombre: boolean };


export async function abrirDbTienda() {
  const db = await SQLite.openDatabaseAsync('dossier.db');
  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      precio REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      descontinuado INTEGER NOT NULL DEFAULT 0
    );
  `);
  return db;
}


export async function guardarProducto(nombre: string, precio: number, stock: number, descontinuado: boolean) {
  const db = await abrirDbTienda();
  const resultado = await db.runAsync(
    'INSERT INTO productos (nombre, precio, stock, descontinuado) VALUES (?, ?, ?, ?)',
    nombre, precio, stock, descontinuado ? 1 : 0,
  );
  return resultado.lastInsertRowId;
}


export async function buscarProductos(filtros: Filtros): Promise<Producto[]> {
  const db = await abrirDbTienda();
  let sql = 'SELECT * FROM productos WHERE 1 = 1'; // siempre verdadero pa encadenar ANDs
  const params: (string | number)[] = [];

  const texto = filtros.texto.trim();
  if (texto !== '') {
    sql += ' AND nombre LIKE ?';
    params.push(`%${texto}%`);
  }

  const min = Number(filtros.min.replace(',', '.'));
  if (filtros.min.trim() !== '' && !isNaN(min)) {
    sql += ' AND precio >= ?';
    params.push(min);
  }

  const max = Number(filtros.max.replace(',', '.'));
  if (filtros.max.trim() !== '' && !isNaN(max)) {
    sql += ' AND precio <= ?';
    params.push(max);
  }

  sql += filtros.ordenarPorNombre ? ' ORDER BY nombre COLLATE NOCASE ASC' : ' ORDER BY id';

  return await db.getAllAsync<Producto>(sql, params);
}
