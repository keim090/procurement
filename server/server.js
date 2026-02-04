const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');
const suppliersRouter = require('./routes/suppliers');
const banksRouter = require('./routes/banks');
const contractsRouter = require('./routes/contracts');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/suppliers', suppliersRouter);
app.use('/api/banks', banksRouter);
app.use('/api/contracts', contractsRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✓ Procurement Backend Server is running on http://localhost:${PORT}`);
  console.log(`✓ Database initialized and ready`);
  console.log(`✓ CORS enabled for frontend communication\n`);
});

process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('\nDatabase connection closed');
    }
    process.exit(0);
  });
});
