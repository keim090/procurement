import React from 'react';
import './Dashboard.css';

const Dashboard = ({ contracts, suppliers = [], banks = [] }) => {
  const getContractStatus = (contract) => {
    const today = new Date();
    const commencementDate = new Date(contract.commencementDate);
    const deliveryDate = new Date(contract.expectedDeliveryDate);

    if (contract.status === 'Self closed') return 'Self closed';
    if (deliveryDate < today) return 'Contract expired';
    if (today < commencementDate) return 'Order';
    if (commencementDate <= today && deliveryDate >= today) return 'Order Delivery';
    return 'Closed';
  };

  const totalContracts = contracts.length;
  const openContracts = contracts.filter(c => getContractStatus(c) === 'Open').length;
  const closedContracts = contracts.filter(c => getContractStatus(c) === 'Closed').length;
  const expiredContracts = contracts.filter(c => getContractStatus(c) === 'Contract expired').length;
  const deliveryContracts = contracts.filter(c => getContractStatus(c) === 'Order Delivery').length;
  const totalValue = contracts.reduce((sum, c) => sum + (parseFloat(c.contractValue) || 0), 0);
  const totalGuarantee = contracts.reduce((sum, c) => sum + (parseFloat(c.advancePaymentValue) || 0), 0);

  // Get upcoming deliveries (within 7 days)
  const upcomingDeliveries = contracts.filter(contract => {
    const deliveryDate = new Date(contract.expectedDeliveryDate);
    const today = new Date();
    const daysUntilDelivery = (deliveryDate - today) / (24 * 60 * 60 * 1000);
    return daysUntilDelivery > 0 && daysUntilDelivery <= 7;
  }).slice(0, 5);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p>Overview of your procurement operations</p>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#3498db' }}>
            <span>📊</span>
          </div>
          <div className="metric-content">
            <h3>{totalContracts}</h3>
            <p>Total Contracts</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#2ecc71' }}>
            <span>✅</span>
          </div>
          <div className="metric-content">
            <h3>{openContracts}</h3>
            <p>Open Contracts</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#f39c12' }}>
            <span>🚚</span>
          </div>
          <div className="metric-content">
            <h3>{deliveryContracts}</h3>
            <p>In Delivery</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#e74c3c' }}>
            <span>⏰</span>
          </div>
          <div className="metric-content">
            <h3>{expiredContracts}</h3>
            <p>Expired</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#9b59b6' }}>
            <span>💰</span>
          </div>
          <div className="metric-content">
            <h3>${totalValue.toFixed(2)}</h3>
            <p>Total Value</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#1abc9c' }}>
            <span>🏦</span>
          </div>
          <div className="metric-content">
            <h3>${totalGuarantee.toFixed(2)}</h3>
            <p>Total Guarantee</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#34495e' }}>
            <span>👥</span>
          </div>
          <div className="metric-content">
            <h3>{suppliers.length}</h3>
            <p>Total Suppliers</p>
          </div>
        </div>
      </div>

      {/* Upcoming Deliveries */}
      {upcomingDeliveries.length > 0 && (
        <div className="upcoming-section">
          <h3>⏰ Upcoming Deliveries (Next 7 Days)</h3>
          <div className="upcoming-list">
            {upcomingDeliveries.map(contract => {
              const deliveryDate = new Date(contract.expectedDeliveryDate);
              const today = new Date();
              const daysLeft = Math.ceil((deliveryDate - today) / (24 * 60 * 60 * 1000));

              return (
                <div key={contract.id} className="upcoming-item">
                  <div className="upcoming-info">
                    <h4>{contract.supplierName}</h4>
                    <p>Expected delivery in <strong>{daysLeft} day(s)</strong></p>
                    <small>{deliveryDate.toLocaleDateString()}</small>
                  </div>
                  <div className="upcoming-value">
                    ${parseFloat(contract.contractValue).toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat-item">
          <span className="stat-label">Closed Contracts:</span>
          <span className="stat-value">{closedContracts}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Active Suppliers:</span>
          <span className="stat-value">{suppliers.length || [...new Set(contracts.map(c => c.supplierName))].length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Banks Involved:</span>
          <span className="stat-value">{banks.length || [...new Set(contracts.map(c => c.advancePaymentBank))].length}</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
