const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// =====================
// SUPPLIER ROUTES
// =====================

app.get('/api/suppliers', (req, res) => {
  db.all('SELECT * FROM suppliers', (err, rows) => {
    if (err) {
      console.error('Error fetching suppliers:', err);
      return res.status(500).json({ error: 'Failed to fetch suppliers' });
    }
    res.json(rows || []);
  });
});

app.post('/api/suppliers', (req, res) => {
  const { name, contact_person, email, phone_country_code, phone, address, city, country } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: 'Supplier name is required' });
  }

  const stmt = db.prepare(`
    INSERT INTO suppliers (name, contact_person, email, phone_country_code, phone, address, city, country)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run([name, contact_person, email, phone_country_code, phone, address, city, country], function(err) {
    if (err) {
      console.error('Error creating supplier:', err);
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Supplier with this name already exists' });
      }
      return res.status(500).json({ error: 'Failed to create supplier' });
    }
    
    const newSupplier = {
      id: this.lastID,
      name, contact_person, email, phone_country_code, phone, address, city, country,
      created_at: new Date().toISOString()
    };
    res.status(201).json(newSupplier);
  });
});

app.get('/api/suppliers/:id', (req, res) => {
  db.get('SELECT * FROM suppliers WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch supplier' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    res.json(row);
  });
});

app.put('/api/suppliers/:id', (req, res) => {
  const { name, contact_person, email, phone_country_code, phone, address, city, country } = req.body;

  const stmt = db.prepare(`
    UPDATE suppliers 
    SET name = ?, contact_person = ?, email = ?, phone_country_code = ?, phone = ?, address = ?, city = ?, country = ?
    WHERE id = ?
  `);

  stmt.run([name, contact_person, email, phone_country_code, phone, address, city, country, req.params.id], function(err) {
    if (err) {
      console.error('Error updating supplier:', err);
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Supplier with this name already exists' });
      }
      return res.status(500).json({ error: 'Failed to update supplier' });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Supplier not found' });
    }

    res.json({
      id: req.params.id,
      name, contact_person, email, phone_country_code, phone, address, city, country
    });
  });
});

app.delete('/api/suppliers/:id', (req, res) => {
  db.run('DELETE FROM suppliers WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete supplier' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    res.json({ message: 'Supplier deleted successfully' });
  });
});

// =====================
// BANK ROUTES
// =====================

app.get('/api/banks', (req, res) => {
  db.all('SELECT * FROM banks', (err, rows) => {
    if (err) {
      console.error('Error fetching banks:', err);
      return res.status(500).json({ error: 'Failed to fetch banks' });
    }
    res.json(rows || []);
  });
});

app.post('/api/banks', (req, res) => {
  const { name, code, contact_person, email, phone_country_code, phone, address, city, country } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: 'Bank name is required' });
  }

  const stmt = db.prepare(`
    INSERT INTO banks (name, code, contact_person, email, phone_country_code, phone, address, city, country)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run([name, code, contact_person, email, phone_country_code, phone, address, city, country], function(err) {
    if (err) {
      console.error('Error creating bank:', err);
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Bank with this name already exists' });
      }
      return res.status(500).json({ error: 'Failed to create bank' });
    }
    
    const newBank = {
      id: this.lastID,
      name, code, contact_person, email, phone_country_code, phone, address, city, country,
      created_at: new Date().toISOString()
    };
    res.status(201).json(newBank);
  });
});

app.get('/api/banks/:id', (req, res) => {
  db.get('SELECT * FROM banks WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch bank' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Bank not found' });
    }
    res.json(row);
  });
});

app.put('/api/banks/:id', (req, res) => {
  const { name, code, contact_person, email, phone_country_code, phone, address, city, country } = req.body;

  const stmt = db.prepare(`
    UPDATE banks 
    SET name = ?, code = ?, contact_person = ?, email = ?, phone_country_code = ?, phone = ?, address = ?, city = ?, country = ?
    WHERE id = ?
  `);

  stmt.run([name, code, contact_person, email, phone_country_code, phone, address, city, country, req.params.id], function(err) {
    if (err) {
      console.error('Error updating bank:', err);
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Bank with this name already exists' });
      }
      return res.status(500).json({ error: 'Failed to update bank' });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Bank not found' });
    }

    res.json({
      id: req.params.id,
      name, code, contact_person, email, phone_country_code, phone, address, city, country
    });
  });
});

app.delete('/api/banks/:id', (req, res) => {
  db.run('DELETE FROM banks WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete bank' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Bank not found' });
    }
    res.json({ message: 'Bank deleted successfully' });
  });
});


app.get('/api/contracts', (req, res) => {
  const query = `
    SELECT c.*, s.name as supplier_name, b.name as bank_name
    FROM contracts c
    LEFT JOIN suppliers s ON c.supplier_id = s.id
    LEFT JOIN banks b ON c.bank_id = b.id
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      console.error('Error fetching contracts:', err);
      return res.status(500).json({ error: 'Failed to fetch contracts' });
    }
    res.json(rows || []);
  });
});

app.post('/api/contracts', (req, res) => {
  const {
    date, supplier_id, contract_date, commencement_date, contract_value,
    expected_delivery_date, bank_id, advance_payment_guarantee_value,
    advance_payment_guarantee_issue_date, advance_payment_guarantee_expiry_date,
    contract_expiry_date, date_extended_delivery, date_extended_contract
  } = req.body;

  if (!supplier_id || !bank_id) {
    return res.status(400).json({ error: 'Supplier and Bank are required' });
  }

  const stmt = db.prepare(`
    INSERT INTO contracts (
      date, supplier_id, contract_date, commencement_date, contract_value,
      expected_delivery_date, bank_id, advance_payment_guarantee_value,
      advance_payment_guarantee_issue_date, advance_payment_guarantee_expiry_date,
      contract_expiry_date, date_extended_delivery, date_extended_contract
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run([
    date, supplier_id, contract_date, commencement_date, contract_value,
    expected_delivery_date, bank_id, advance_payment_guarantee_value,
    advance_payment_guarantee_issue_date, advance_payment_guarantee_expiry_date,
    contract_expiry_date, date_extended_delivery, date_extended_contract
  ], function(err) {
    if (err) {
      console.error('Error creating contract:', err);
      return res.status(500).json({ error: 'Failed to create contract' });
    }

    const newContract = {
      id: this.lastID,
      date, supplier_id, contract_date, commencement_date, contract_value,
      expected_delivery_date, bank_id, advance_payment_guarantee_value,
      advance_payment_guarantee_issue_date, advance_payment_guarantee_expiry_date,
      contract_expiry_date, date_extended_delivery, date_extended_contract,
      status: 'Open',
      created_at: new Date().toISOString()
    };
    res.status(201).json(newContract);
  });
});

app.get('/api/contracts/:id', (req, res) => {
  db.get(
    `SELECT c.*, s.name as supplier_name, b.name as bank_name
     FROM contracts c
     LEFT JOIN suppliers s ON c.supplier_id = s.id
     LEFT JOIN banks b ON c.bank_id = b.id
     WHERE c.id = ?`,
    [req.params.id],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch contract' });
      }
      if (!row) {
        return res.status(404).json({ error: 'Contract not found' });
      }
      res.json(row);
    }
  );
});

app.put('/api/contracts/:id', (req, res) => {
  const {
    date, supplier_id, contract_date, commencement_date, contract_value,
    expected_delivery_date, bank_id, advance_payment_guarantee_value,
    advance_payment_guarantee_issue_date, advance_payment_guarantee_expiry_date,
    contract_expiry_date, date_extended_delivery, date_extended_contract
  } = req.body;

  const stmt = db.prepare(`
    UPDATE contracts SET
      date = ?, supplier_id = ?, contract_date = ?, commencement_date = ?, contract_value = ?,
      expected_delivery_date = ?, bank_id = ?, advance_payment_guarantee_value = ?,
      advance_payment_guarantee_issue_date = ?, advance_payment_guarantee_expiry_date = ?,
      contract_expiry_date = ?, date_extended_delivery = ?, date_extended_contract = ?
    WHERE id = ?
  `);

  stmt.run([
    date, supplier_id, contract_date, commencement_date, contract_value,
    expected_delivery_date, bank_id, advance_payment_guarantee_value,
    advance_payment_guarantee_issue_date, advance_payment_guarantee_expiry_date,
    contract_expiry_date, date_extended_delivery, date_extended_contract, req.params.id
  ], function(err) {
    if (err) {
      console.error('Error updating contract:', err);
      return res.status(500).json({ error: 'Failed to update contract' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json({
      id: req.params.id,
      date, supplier_id, contract_date, commencement_date, contract_value,
      expected_delivery_date, bank_id, advance_payment_guarantee_value,
      advance_payment_guarantee_issue_date, advance_payment_guarantee_expiry_date,
      contract_expiry_date, date_extended_delivery, date_extended_contract
    });
  });
});

app.delete('/api/contracts/:id', (req, res) => {
  db.run('DELETE FROM contracts WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete contract' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Contract not found' });
    }
    res.json({ message: 'Contract deleted successfully' });
  });
});

// =====================
// HEALTH CHECK
// =====================
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running with SQLite database (procure.db)' });
});

// =====================
// START SERVER
// =====================

app.listen(PORT, () => {
  console.log(`\n✓ Procurement Backend Server is running on http://localhost:${PORT}`);
  console.log(`✓ Database: procure.db (SQLite)`);
  console.log(`✓ CORS enabled for frontend communication`);
  console.log(`✓ Data persists to database\n`);
});

process.on('SIGINT', () => {
  console.log('\nServer shutting down...');
  process.exit(0);
});