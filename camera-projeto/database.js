import * as SQLite from 'expo-sqlite';

let db = null;

async function getDb() {
  if (db === null) {
    db = await SQLite.openDatabaseAsync("rn_biotracker");
  }
  return db;
}


export const createTable = async () => {
  try {
    const database = await getDb();
    await database.execAsync(
      "CREATE TABLE IF NOT EXISTS plantas (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, descricao TEXT, fotoUri TEXT);"
    );
    console.log("Tabela criada com sucesso!");
  } catch (error) {
    console.error("Erro ao criar tabela:", error.message);
  }
};

export const addPlanta = async (nome, descricao, fotoUri) => {
  try {
    const database = await getDb();
    await database.runAsync(
      "INSERT INTO plantas (nome, descricao, fotoUri) VALUES (?, ?, ?)",
      [nome.trim(), descricao.trim(), fotoUri]
    );
    console.log(`${nome} adicionada com sucesso!`);
  } catch (error) {
    console.error("Erro ao adicionar planta:", error.message);
    throw error;
  }
};


export const getPlantas = async () => {
  try {
    const database = await getDb();
    const results = await database.getAllAsync('SELECT * FROM plantas ORDER BY id DESC');
    console.log("Plantas carregadas com sucesso!");
    return results;
  } catch (error) {
    console.error("Erro ao carregar plantas:", error.message);
    return [];
  }
};


export const deletePlanta = async (id) => {
  try {
    const database = await getDb();
    await database.runAsync("DELETE FROM plantas WHERE id = ?", [id]);
    console.log(`Planta ${id} excluída.`);
  } catch (error) {
    console.error("Erro ao deletar planta:", error.message);
    throw error;
  }
};