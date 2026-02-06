const express = require('express');
const router = express.Router();
const db = require('../database');

// Get all suppliers
router.get('/', (req, res) => {
  db.all('SELECT * FROM suppliers ORDER BY name', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Get supplier by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM suppliers WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (row) {
      res.json(row);
    } else {
      res.status(404).json({ error: 'Supplier not found' });
    }
  });
});

// Add new supplier
router.post('/', (req, res) => {
  const { name, contact_person, email, phone_country_code, phone, address, city, country } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Supplier name is required' });
  }

  db.run(
    'INSERT INTO suppliers (name, contact_person, email, phone_country_code, phone, address, city, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [name, contact_person, email, phone_country_code, phone, address, city, country],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          res.status(400).json({ error: 'Supplier with this name already exists' });
        } else {
          res.status(500).json({ error: err.message });
        }
      } else {
        // Return the full supplier row after insertion
        db.get('SELECT * FROM suppliers WHERE id = ?', [this.lastID], (err2, row) => {
          if (err2) {
            res.status(201).json({ id: this.lastID, name });
          } else {
            res.status(201).json(row);
          }
        });
      }
    }
  );
});

// Update supplier
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, contact_person, email, phone_country_code, phone, address, city, country } = req.body;

  db.run(
    'UPDATE suppliers SET name=?, contact_person=?, email=?, phone_country_code=?, phone=?, address=?, city=?, country=? WHERE id=?',
    [name, contact_person, email, phone_country_code, phone, address, city, country, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: 'Supplier not found' });
      } else {
        res.json({ id, name });
      }
    }
  );
});

// Delete supplier
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM suppliers WHERE id=?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ error: 'Supplier not found' });
    } else {
      res.json({ message: 'Supplier deleted successfully' });
    }
  });
});

module.exports = router;
