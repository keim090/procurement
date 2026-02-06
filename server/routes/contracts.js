const express = require('express');
const router = express.Router();
const db = require('../database');

// Get all contracts
router.get('/', (req, res) => {
  db.all(`
    SELECT 
      c.*,
      s.name as supplier_name,
      b.name as bank_name
    FROM contracts c
    LEFT JOIN suppliers s ON c.supplier_id = s.id
    LEFT JOIN banks b ON c.bank_id = b.id
    ORDER BY c.created_at DESC
  `, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Get contract by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get(`
    SELECT 
      c.*,
      s.name as supplier_name,
      b.name as bank_name
    FROM contracts c
    LEFT JOIN suppliers s ON c.supplier_id = s.id
    LEFT JOIN banks b ON c.bank_id = b.id
    WHERE c.id = ?
  `, [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (row) {
      res.json(row);
    } else {
      res.status(404).json({ error: 'Contract not found' });
    }
  });
});

// Add new contract
router.post('/', (req, res) => {
  const {
    date,
    supplier_id,
    contract_date,
    commencement_date,
    contract_value,
    expected_delivery_date,
    expiry_date,
    bank_id,
    advance_payment_value,
    status
  } = req.body;

  // Validate required fields
  if (!supplier_id || !bank_id || !contract_value) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.run(
    `INSERT INTO contracts 
      (date, supplier_id, contract_date, commencement_date, expiry_date, contract_value, 
       expected_delivery_date, bank_id, advance_payment_value, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      date || new Date().toISOString().split('T')[0],
      supplier_id,
      contract_date,
      commencement_date,
      expiry_date,
      contract_value,
      expected_delivery_date,
      bank_id,
      advance_payment_value,
      status || 'Open'
    ],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.status(201).json({
          id: this.lastID,
          message: 'Contract added successfully'
        });
      }
    }
  );
});

// Update contract status
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  db.run(
    'UPDATE contracts SET status=? WHERE id=?',
    [status, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: 'Contract not found' });
      } else {
        res.json({ message: 'Contract updated successfully' });
      }
    }
  );
});

// Update full contract fields
router.put('/:id/edit', (req, res) => {
  const { id } = req.params;
  const {
    date,
    supplier_id,
    contract_date,
    commencement_date,
    expiry_date,
    contract_value,
    expected_delivery_date,
    bank_id,
    advance_payment_value,
    status
  } = req.body;

  db.run(
    `UPDATE contracts SET date=?, supplier_id=?, contract_date=?, commencement_date=?, expiry_date=?, contract_value=?, expected_delivery_date=?, bank_id=?, advance_payment_value=?, status=? WHERE id=?`,
    [date, supplier_id, contract_date, commencement_date, expiry_date, contract_value, expected_delivery_date, bank_id, advance_payment_value, status || 'Open', id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: 'Contract not found' });
      } else {
        res.json({ message: 'Contract updated successfully' });
      }
    }
  );
});

// Delete contract
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM contracts WHERE id=?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ error: 'Contract not found' });
    } else {
      res.json({ message: 'Contract deleted successfully' });
    }
  });
});

// Get contract statistics
router.get('/stats/overview', (req, res) => {
  const today = new Date().toISOString().split('T')[0];

  db.get(`
    SELECT 
      COUNT(*) as total_contracts,
      SUM(CASE WHEN status='Open' THEN 1 ELSE 0 END) as open_contracts,
      SUM(CASE WHEN status='Closed' THEN 1 ELSE 0 END) as closed_contracts,
      SUM(contract_value) as total_value,
      SUM(advance_payment_value) as total_guarantee
    FROM contracts
  `, (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(row);
    }
  });
});

module.exports = router;
