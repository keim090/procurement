const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'procurement.db');

let db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

const initializeDatabase = () => {
  // Create Suppliers table
  db.run(`
    CREATE TABLE IF NOT EXISTS suppliers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      contact_person TEXT,
      email TEXT,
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

  // Create Contracts table
  db.run(`
    CREATE TABLE IF NOT EXISTS contracts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      supplier_id INTEGER NOT NULL,
      contract_date TEXT NOT NULL,
      commencement_date TEXT NOT NULL,
      contract_value REAL NOT NULL,
      expected_delivery_date TEXT NOT NULL,
      bank_id INTEGER NOT NULL,
      advance_payment_value REAL NOT NULL,
      status TEXT DEFAULT 'Open',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(supplier_id) REFERENCES suppliers(id),
      FOREIGN KEY(bank_id) REFERENCES banks(id)
    )
  `, (err) => {
    if (err) console.error('Error creating contracts table:', err);
    else console.log('Contracts table ready');
  });

  // Insert sample data if tables are empty
  db.get('SELECT COUNT(*) as count FROM suppliers', (err, row) => {
    if (row && row.count === 0) {
      insertSampleData();
    }
  });
};

const insertSampleData = () => {
  const suppliers = [
    { name: 'TV Home and Sales', contact: 'Contact Person', email: 'info@tvhome.com', phone: '+263-1-234-567' },
    { name: 'PRO Brands', contact: 'Contact Person', email: 'info@probrands.com', phone: '+263-1-234-568' },
    { name: 'Dischem', contact: 'Contact Person', email: 'info@dischem.com', phone: '+263-1-234-569' },
    { name: 'Liquid', contact: 'Contact Person', email: 'info@liquid.com', phone: '+263-1-234-570' },
    { name: 'Econet', contact: 'Contact Person', email: 'info@econet.com', phone: '+263-1-234-571' },
    { name: 'OK Mart', contact: 'Contact Person', email: 'info@okmart.com', phone: '+263-1-234-572' },
    { name: 'Aquaclear', contact: 'Contact Person', email: 'info@aquaclear.com', phone: '+263-1-234-573' },
    { name: 'HP', contact: 'Contact Person', email: 'info@hp.com', phone: '+263-1-234-574' },
    { name: 'Dell', contact: 'Contact Person', email: 'info@dell.com', phone: '+263-1-234-575' },
  ];

  const banks = [
    { name: 'First Capital Bank', code: 'FCB001', contact: 'Contact Person', email: 'info@fcb.com', phone: '+263-1-567-9000' },
    { name: 'Banc ABC', code: 'ABC002', contact: 'Contact Person', email: 'info@bancabc.com', phone: '+263-1-567-9001' },
    { name: 'Stanbic Bank', code: 'SB003', contact: 'Contact Person', email: 'info@stanbic.com', phone: '+263-1-567-9002' },
    { name: 'CABS', code: 'CABS004', contact: 'Contact Person', email: 'info@cabs.com', phone: '+263-1-567-9003' },
    { name: 'Zb Bank', code: 'ZB005', contact: 'Contact Person', email: 'info@zbbank.com', phone: '+263-1-567-9004' },
  ];

  suppliers.forEach(supplier => {
    db.run(
      'INSERT OR IGNORE INTO suppliers (name, contact_person, email, phone) VALUES (?, ?, ?, ?)',
      [supplier.name, supplier.contact, supplier.email, supplier.phone]
    );
  });

  banks.forEach(bank => {
    db.run(
      'INSERT OR IGNORE INTO banks (name, code, contact_person, email, phone) VALUES (?, ?, ?, ?, ?)',
      [bank.name, bank.code, bank.contact, bank.email, bank.phone]
    );
  });
};

module.exports = db;
