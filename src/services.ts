import TurboSqlite from "react-native-turbo-sqlite";
import { DocumentDirectoryPath } from "@dr.pogodin/react-native-fs";

const db = TurboSqlite.openDatabase(DocumentDirectoryPath + "/test.db");

export const createTable = () => {
  return db.executeSql(
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, age INTEGER)",
    []
  );
};

export const insertUser = (name: string, age: number) => {
  return db.executeSql("INSERT INTO users (name, age) VALUES (?, ?)", [
    name,
    age,
  ]);
};

export const getUsers = () => {
  return db.executeSql("SELECT * FROM users", []);
};