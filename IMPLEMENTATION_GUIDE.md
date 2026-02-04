# Quick Implementation Guide

## Step 1: Stop the servers
Press Ctrl+C in both terminal windows where backend and frontend are running.

## Step 2: Backup old files (Optional)
```powershell
# Create backup folder
mkdir src/components/backup
Copy-Item src/components/Notifications.jsx src/components/backup/
Copy-Item src/components/Notifications.css src/components/backup/
Copy-Item src/components/Dashboard.jsx src/components/backup/
Copy-Item src/components/Dashboard.css src/components/backup/
Copy-Item src/App.jsx src/components/backup/
```

## Step 3: Replace component files
```powershell
# Replace Notifications
Remove-Item src/components/Notifications.jsx
Remove-Item src/components/Notifications.css
Rename-Item src/components/Notifications_New.jsx src/components/Notifications.jsx
Rename-Item src/components/Notifications_New.css src/components/Notifications.css

# Replace Dashboard
Remove-Item src/components/Dashboard.jsx
Remove-Item src/components/Dashboard.css
Rename-Item src/components/Dashboard_New.jsx src/components/Dashboard.jsx
Rename-Item src/components/Dashboard_New.css src/components/Dashboard.css
```

## Step 4: Update App.jsx

Replace the imports section to use contractAPI:
```javascript
import { contractAPI } from './services/api';
```

Replace the state initialization to use database:
```javascript
const [contracts, setContracts] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  loadContracts();
}, []);

const loadContracts = async () => {
  setLoading(true);
  try {
    const data = await contractAPI.getAll();
    setContracts(data || []);
  } catch (error) {
    console.error('Error loading contracts:', error);
  } finally {
    setLoading(false);
  }
};

const handleContractAdded = () => {
  loadContracts();
};
```

Update the ContractForm call:
```javascript
<ContractForm 
  onSubmit={handleFormSubmit}
  onContractAdded={handleContractAdded}
/>
```

Pass loading prop to Dashboard:
```javascript
<Dashboard contracts={contracts} loading={loading} />
```

## Step 5: Restart servers

```powershell
# Terminal 1: Backend
cd server
node server.js

# Terminal 2: Frontend
npm start
```

## Step 6: Test the system

1. Navigate to http://localhost:3000
2. Go to "Add Contract" tab
3. Select supplier and bank from dropdowns
4. Fill in all required fields
5. Submit the form
6. Check:
   - ✓ Contract count increases on dashboard
   - ✓ Notifications appear for upcoming dates
   - ✓ Dashboard metrics update
   - ✓ Contract appears in Reports

## Troubleshooting

If you get a CORS error:
- Make sure backend is running on port 5000
- Check that CORS is enabled in server.js

If notifications don't show:
- Check browser console for errors
- Verify contracts have expected_delivery_date values
- Make sure dates are in YYYY-MM-DD format

If contracts don't appear on dashboard:
- Verify backend is connected (check http://localhost:5000/health)
- Check browser Network tab for /api/contracts requests
- Verify database has data

## Database Verification

Check if data is being saved:
```powershell
# Install sqlite3 CLI (if not already installed)
# Or use any SQLite viewer tool

# Query database directly
sqlite3 server/procurement.db
> SELECT * FROM contracts;
