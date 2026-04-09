import * as SQLite from "expo-sqlite";

let db;

const CREATE_SQL = `CREATE TABLE IF NOT EXISTS locations (
id INTEGER PRIMARY KEY autoincrement, latitude varchar(255) NOT NULL,
longitude varchar(255) NOT NULL)`;

function data() {
  if (!db) {
    db = SQLite.openDatabaseSync("myLocation.sqlite");
  }

  db.execSync(CREATE_SQL);
}

export async function getAllLocations() {
  data();
  return await db.getAllAsync("SELECT * FROM locations ORDER BY id DESC");
}

export async function insertLocation(data) {
  data();
  const params = [data.latitude, data.longitude];
  console.log(params);
  return await db.runAsync(
    "INSERT INTO locations (latitude, longitude) VALUES (?,?)",
    params
  );
}
