import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ContractForm from './components/ContractForm';
import Notifications from './components/Notifications';
import Reports from './components/Reports';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [contracts, setContracts] = useState(() => {
    const saved = localStorage.getItem('procurementContracts');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // Save contracts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('procurementContracts', JSON.stringify(contracts));
  }, [contracts]);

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
            <h1><span className="material-symbols-outlined">contract</span> Procurement Management System</h1>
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
                <Dashboard contracts={contracts} />
              </section>
            )}

            {activeTab === 'input' && (
              <section className="tab-pane">
                <ContractForm onSubmit={handleFormSubmit} />
              </section>
            )}

            {activeTab === 'reports' && (
              <section className="tab-pane">
                {contracts.length > 0 ? (
                  <Reports contracts={contracts} />
                ) : (
                  <div className="empty-state">
                    <p>No contracts added yet. Go to Add Contract to add your first contract.</p>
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
