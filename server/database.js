const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'procure.db');

let db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database: procure.db');
    initializeDatabase();
  }
});

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

const initializeDatabase = () => {
  // Create Suppliers table
  db.run(`
    CREATE TABLE IF NOT EXISTS suppliers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      contact_person TEXT,
      email TEXT,
      phone_country_code TEXT,
      phone TEXT,
      address TEXT,
      city TEXT,
      country TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('Error creating suppliers table:', err);
    else console.log('Suppliers table ready');
  });

  // Create Banks table
  db.run(`
    CREATE TABLE IF NOT EXISTS banks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      code TEXT,
      contact_person TEXT,
      email TEXT,
      phone_country_code TEXT,
      phone TEXT,
      address TEXT,
      city TEXT,
      country TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('Error creating banks table:', err);
    else console.log('Banks table ready');
  });

  // Create Contracts table with all specified fields
  db.run(`
    CREATE TABLE IF NOT EXISTS contracts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      supplier_id INTEGER NOT NULL,
      contract_date TEXT,
      commencement_date TEXT,
      contract_value REAL,
      expected_delivery_date TEXT,
      bank_id INTEGER NOT NULL,
      advance_payment_guarantee_value REAL,
      advance_payment_guarantee_issue_date TEXT,
      advance_payment_guarantee_expiry_date TEXT,
      contract_expiry_date TEXT,
      date_extended_delivery TEXT,
      date_extended_contract TEXT,
      status TEXT DEFAULT 'Open',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(supplier_id) REFERENCES suppliers(id),
      FOREIGN KEY(bank_id) REFERENCES banks(id)
    )
  `, (err) => {
    if (err) console.error('Error creating contracts table:', err);
    else console.log('Contracts table ready');
  });
};

module.exports = db;
