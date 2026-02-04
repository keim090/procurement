# Procurement Management System - Database Setup

## System Architecture

The application now uses a two-tier architecture:
- **Frontend**: React application (Port 3000)
- **Backend**: Node.js/Express server with SQLite database (Port 5000)

## Database Schema

### Tables

#### Suppliers Table
```sql
CREATE TABLE suppliers (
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
```

#### Banks Table
```sql
CREATE TABLE banks (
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
```

#### Contracts Table
```sql
CREATE TABLE contracts (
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
```

## Pre-loaded Sample Data

### Suppliers (4)
1. Acme Corporation
2. Global Supplies Ltd
3. Tech Innovations Inc
4. Premium Parts Co

### Banks (4)
1. National Bank
2. International Finance
3. Trade Credit Bank
4. Global Banking Group

## API Endpoints

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `GET /api/suppliers/:id` - Get supplier by ID
- `POST /api/suppliers` - Create new supplier
- `PUT /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

### Banks
- `GET /api/banks` - Get all banks
- `GET /api/banks/:id` - Get bank by ID
- `POST /api/banks` - Create new bank
- `PUT /api/banks/:id` - Update bank
- `DELETE /api/banks/:id` - Delete bank

## Running the Application

### Backend Server
```bash
cd server
npm install
npm start
```
Backend will run on `http://localhost:5000`

### Frontend React App
```bash
npm install
npm start
```
Frontend will run on `http://localhost:3000`

## Updated Form Features

The Contract Entry form now includes:

1. **Supplier Dropdown**: Select from pre-existing suppliers in the database
2. **Bank Dropdown**: Select from pre-existing banks in the database
3. **Real-time Validation**: Dropdowns are required fields
4. **Loading States**: Shows "Loading..." while fetching data
5. **Error Handling**: Gracefully handles API failures

## How to Add New Suppliers or Banks

You can add new suppliers and banks via the API:

### Add Supplier
```bash
curl -X POST http://localhost:5000/api/suppliers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Supplier",
    "contact_person": "John Doe",
    "email": "john@supplier.com",
    "phone": "+1-234-567-8900"
  }'
```

### Add Bank
```bash
curl -X POST http://localhost:5000/api/banks \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Bank",
    "code": "NB001",
    "contact_person": "Jane Smith",
    "email": "jane@bank.com",
    "phone": "+1-234-567-9000"
  }'
```

## Database File Location

The SQLite database file is stored at:
```
c:\Users\user\Desktop\procurement\server\procurement.db
```

The database is automatically created and initialized on first backend server run.

## Future Enhancements

- Add UI for managing Suppliers and Banks
- Add database backup/export functionality
- Implement user authentication
- Add audit logging
- Implement data validation rules
- Add bulk import from CSV
