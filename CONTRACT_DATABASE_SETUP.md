# Database Integration & Contract Management - Update Guide

## Changes Made

### 1. Backend API Enhancements

#### New Contract API Endpoint (`server/routes/contracts.js`)
- `GET /api/contracts` - Retrieve all contracts with supplier and bank info
- `GET /api/contracts/:id` - Get specific contract
- `POST /api/contracts` - Add new contract to database
- `PUT /api/contracts/:id` - Update contract status
- `DELETE /api/contracts/:id` - Delete contract
- `GET /api/contracts/stats/overview` - Get contract statistics

**Contract Data Structure:**
```json
{
  "id": 1,
  "date": "2026-02-03",
  "supplier_id": 1,
  "supplier_name": "Acme Corporation",
  "contract_date": "2026-02-01",
  "commencement_date": "2026-02-05",
  "contract_value": 50000,
  "expected_delivery_date": "2026-02-10",
  "bank_id": 1,
  "bank_name": "National Bank",
  "advance_payment_value": 5000,
  "status": "Open",
  "created_at": "2026-02-03T10:30:00"
}
```

### 2. Frontend API Service Updates (`src/services/api.js`)

Added `contractAPI` object with methods:
- `getAll()` - Fetch all contracts
- `create(data)` - Add new contract
- `updateStatus(id, status)` - Update contract status
- `getStats()` - Get contract statistics

### 3. Enhanced Notification System

#### Multi-Alert Notifications (`src/components/Notifications_New.jsx`)

The system now sends 3 types of alerts:

1. **🚚 Delivery Alert (1 Day)**
   - Triggered when Expected Delivery Date is within 1 day
   - Priority: HIGH (red alert)
   - Critical for immediate action

2. **🏦 Payment Guarantee Alert (3 Days)**
   - Triggered when Advance Payment Guarantee date is within 3 days
   - Priority: MEDIUM (yellow alert)
   - Requires action within 3 days

3. **⏰ Contract Expiry Alert (1 Week)**
   - Triggered when Contract expiry date is within 7 days
   - Priority: MEDIUM (yellow alert)
   - Planning alerts for upcoming renewals

#### Alert Features:
- Real-time calculation of days remaining
- Color-coded by priority
- Dismissible notifications
- Shows supplier, bank, value, and date information
- Prevents duplicate alerts for same contract

### 4. Updated Dashboard (`src/components/Dashboard_New.jsx`)

#### New Metrics:
- **Total Contracts** - All contracts in database
- **Active Contracts** - Contracts currently active
- **In Delivery** - Contracts in delivery phase
- **Pending Start** - Contracts not yet commenced
- **Expired** - Contracts past delivery date
- **Total Value** - Sum of all contract values
- **Total Guarantee** - Sum of all guarantee values

#### Contract Status Detection:
```javascript
// Status Determination Logic:
if (deliveryDate < today) → "Expired"
if (commencementDate > today) → "Pending"
if (commencementDate ≤ today && deliveryDate ≥ today) → "Active"
```

#### Dashboard Features:
- Loading states while fetching from database
- Upcoming deliveries widget (next 7 days)
- Contract status distribution bars
- Real-time statistics
- Responsive design

### 5. Updated Contract Form (`src/components/ContractForm.jsx`)

#### Database Integration:
- Submits form data directly to backend API
- Uses supplier and bank IDs instead of names
- Provides server-side validation
- Auto-refreshes contract list after successful submission
- Better error handling and user feedback

### 6. Main App Component Update (`src/App.jsx`)

#### Features:
- Loads contracts from database on component mount
- Real-time data refresh after new contract added
- Loading states
- Passes `onContractAdded` callback to form
- Manages active tab state

## Database Schema

The Contracts table structure:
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

## How Notifications Work

### Alert Generation Process:

1. **Component loads** → Fetches contracts from database
2. **useEffect triggers** → Recalculates alerts whenever contracts change
3. **For each contract:**
   - Calculate days until delivery date
   - Calculate days until guarantee expiry
   - Calculate days until contract expiry
4. **Generate alerts** for dates within thresholds:
   - Delivery: ≤ 1 day
   - Guarantee: ≤ 3 days
   - Expiry: ≤ 7 days
5. **Display alerts** with:
   - Type icon and title
   - Priority color (red/yellow)
   - Supplier and bank info
   - Contract value
   - Days remaining
   - Dismissible button

### Alert Priority Levels:

| Priority | Color | Trigger | Action |
|----------|-------|---------|--------|
| HIGH | Red | ≤ 1 day to delivery | Urgent - Immediate action needed |
| MEDIUM | Yellow | ≤ 3 days to guarantee or ≤ 7 days to expiry | Important - Plan action |
| LOW | Blue | General information | Informational |

## Implementation Steps

### To implement the new system:

1. **Replace old Notifications component:**
   ```bash
   # Remove: src/components/Notifications.jsx
   # Remove: src/components/Notifications.css
   # Add: src/components/Notifications_New.jsx (rename to Notifications.jsx)
   # Add: src/components/Notifications_New.css (rename to Notifications.css)
   ```

2. **Replace old Dashboard component:**
   ```bash
   # Remove: src/components/Dashboard.jsx
   # Remove: src/components/Dashboard.css
   # Add: src/components/Dashboard_New.jsx (rename to Dashboard.jsx)
   # Add: src/components/Dashboard_New.css (rename to Dashboard.css)
   ```

3. **Update App.jsx:**
   ```bash
   # Replace src/App.jsx with the new version that uses contractAPI
   ```

4. **Restart servers:**
   ```bash
   # Backend
   cd server
   node server.js
   
   # Frontend (new terminal)
   npm start
   ```

## Testing Scenarios

### Test Alert Generation:

1. **Delivery Alert Test:**
   - Add contract with expectedDeliveryDate = today
   - Should show HIGH priority red alert

2. **Guarantee Alert Test:**
   - Add contract with commencementDate = 2 days away
   - Should show MEDIUM priority yellow alert

3. **Expiry Alert Test:**
   - Add contract with expectedDeliveryDate = 5 days away
   - Should show MEDIUM priority yellow alert

4. **Dashboard Count Test:**
   - Add multiple contracts
   - Dashboard should increment total count
   - Status distribution should update

5. **Active Contract Test:**
   - Add contract with past commencement date
   - Add contract with future delivery date
   - Should show as "Active" contract

## Features Summary

✅ Database stores all contract information
✅ Contracts auto-increment dashboard counter
✅ Real-time active/expired contract detection
✅ Multi-stage notification system
✅ 3 different alert types with different time thresholds
✅ Priority-based alert colors
✅ Dismissible notifications
✅ Dashboard displays contract statistics
✅ Supplier and bank linked from database
✅ Foreign key relationships

## Future Enhancements

- Email/SMS notifications
- Calendar view of contract dates
- Bulk contract import from CSV
- Contract renewal management
- Payment schedule tracking
- Document attachment system
- Audit logging
- User role-based access control
