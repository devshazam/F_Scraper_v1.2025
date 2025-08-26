// const sqlite3 = require('sqlite3').verbose();
// import sqlite3 from 'sqlite3';
// const db = new sqlite3.Database('src/db/main.db');


import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('src/db/main.db');

// Initialize SQLite database
const initDatabase = `
CREATE TABLE IF NOT EXISTS requests (
	id INTEGER PRIMARY KEY,
	link_collected BOOLEAN DEFAULT 0,
	type INTEGER NOT NULL,
	email_collected BOOLEAN DEFAULT 0,
	request TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS links (
	id INTEGER PRIMARY KEY,
	link TEXT NOT NULL UNIQUE,
	check_contacts BOOLEAN DEFAULT 0,
	done BOOLEAN DEFAULT 0,
	error BOOLEAN DEFAULT 0,
	type INTEGER NOT NULL,
	request_id INTEGER,
	FOREIGN KEY (request_id) REFERENCES requests (id)
);

CREATE TABLE IF NOT EXISTS emails (
	id INTEGER PRIMARY KEY,
	email TEXT NOT NULL UNIQUE, 
	num_sent INTEGER DEFAULT 0,
	type INTEGER NOT NULL,
	link_id INTEGER,
	FOREIGN KEY (link_id) REFERENCES links (id)
);
`;

db.exec(initDatabase);

export default db;

