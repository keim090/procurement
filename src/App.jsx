import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ContractForm from './components/ContractForm';
import SupplierForm from './components/SupplierForm';
import BankForm from './components/BankForm';
import Notifications from './components/Notifications';
import Reports from './components/Reports';
import Dashboard from './components/Dashboard';
import { supplierAPI, bankAPI } from './services/api';
import './App.css';

function App() {
  const [contracts, setContracts] = useState(() => {
    // Always start with empty contracts (clear localStorage)
    localStorage.removeItem('procurementContracts');
    return [];
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  const [suppliers, setSuppliers] = useState([]);
  const [banks, setBanks] = useState([]);

  // Save contracts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('procurementContracts', JSON.stringify(contracts));
  }, [contracts]);

  // Load suppliers and banks on mount
  useEffect(() => {
    const loadData = async () => {
      const s = await supplierAPI.getAll();
      const b = await bankAPI.getAll();
      setSuppliers(s);
      setBanks(b);
    };
    loadData();
  }, []);

  const handleFormSubmit = (newContract) => {
    setContracts(prev => [...prev, newContract]);
    // Show success notification
    alert('Contract added successfully!');
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="app-main-wrapper">
        <header className="app-header">
          <div className="header-content">
            <h1>Procurement Management System</h1>
            <p>Manage contracts, suppliers, and payment guarantees efficiently</p>
          </div>
        </header>

        <main className="app-main">
          {/* Notifications always visible */}
          {contracts.length > 0 && <Notifications contracts={contracts} />}

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'dashboard' && (
              <section className="tab-pane">
                <Dashboard contracts={contracts} suppliers={suppliers} banks={banks} />
              </section>
            )}

            {activeTab === 'input' && (
              <section className="tab-pane">
                <ContractForm onSubmit={handleFormSubmit} />
              </section>
            )}

            {activeTab === 'suppliers' && (
              <section className="tab-pane">
                <SupplierForm onSupplierAdded={async (newSupplier) => {
                  // Refresh suppliers list
                  const s = await supplierAPI.getAll();
                  setSuppliers(s);
                  alert('Supplier added successfully!');
                }} />
              </section>
            )}

            {activeTab === 'banks' && (
              <section className="tab-pane">
                <BankForm onBankAdded={async (newBank) => {
                  const b = await bankAPI.getAll();
                  setBanks(b);
                  alert('Bank added successfully!');
                }} />
              </section>
            )}

            {activeTab === 'reports' && (
              <section className="tab-pane">
                {contracts.length > 0 || suppliers.length > 0 ? (
                  <Reports contracts={contracts} suppliers={suppliers} banks={banks} />
                ) : (
                  <div className="empty-state">
                    <p>No contracts or suppliers added yet. Go to Add Contract / Add Supplier to begin.</p>
                  </div>
                )}
              </section>
            )}
          </div>
        </main>

        <footer className="app-footer">
          <p>&copy; 2026 Procurement Management System. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
