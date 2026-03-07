import sqlite from "sqlite3";

const db = new sqlite.Database(":memory");

db.serialize(() => {});
