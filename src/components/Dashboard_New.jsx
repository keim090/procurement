import React, { useMemo } from 'react';
import './Dashboard.css';

const Dashboard = ({ contracts, loading }) => {
  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let activeContracts = 0;
    let expiredContracts = 0;
    let pendingContracts = 0;
    let deliveryContracts = 0;

    contracts.forEach(contract => {
      const deliveryDate = new Date(contract.expected_delivery_date || contract.expectedDeliveryDate);
      const commencementDate = new Date(contract.commencement_date || contract.commencementDate);

      if (deliveryDate < today) {
        expiredContracts++;
      } else if (commencementDate > today) {
        pendingContracts++;
      } else if (commencementDate <= today && deliveryDate >= today) {
        deliveryContracts++;
        activeContracts++;
      } else {
        activeContracts++;
      }
    });

    const totalValue = contracts.reduce((sum, c) => sum + (parseFloat(c.contract_value || c.contractValue) || 0), 0);
    const totalGuarantee = contracts.reduce((sum, c) => sum + (parseFloat(c.advance_payment_value || c.advancePaymentValue) || 0), 0);

    return {
      totalContracts: contracts.length,
      activeContracts,
      expiredContracts,
      pendingContracts,
      deliveryContracts,
      totalValue,
      totalGuarantee
    };
  }, [contracts]);

  const upcomingDeliveries = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return contracts
      .filter(contract => {
        const deliveryDate = new Date(contract.expected_delivery_date || contract.expectedDeliveryDate);
        const daysUntilDelivery = (deliveryDate - today) / (24 * 60 * 60 * 1000);
        return daysUntilDelivery > 0 && daysUntilDelivery <= 7;
      })
      .sort((a, b) => {
        const dateA = new Date(a.expected_delivery_date || a.expectedDeliveryDate);
        const dateB = new Date(b.expected_delivery_date || b.expectedDeliveryDate);
        return dateA - dateB;
      })
      .slice(0, 5);
  }, [contracts]);

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-state">
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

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
            <h3>{stats.totalContracts}</h3>
            <p>Total Contracts</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#2ecc71' }}>
            <span>✅</span>
          </div>
          <div className="metric-content">
            <h3>{stats.activeContracts}</h3>
            <p>Active Contracts</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#f39c12' }}>
            <span>🚚</span>
          </div>
          <div className="metric-content">
            <h3>{stats.deliveryContracts}</h3>
            <p>In Delivery</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#9b59b6' }}>
            <span>⏳</span>
          </div>
          <div className="metric-content">
            <h3>{stats.pendingContracts}</h3>
            <p>Pending Start</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#e74c3c' }}>
            <span>⏰</span>
          </div>
          <div className="metric-content">
            <h3>{stats.expiredContracts}</h3>
            <p>Expired</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#1abc9c' }}>
            <span>💰</span>
          </div>
          <div className="metric-content">
            <h3>${(stats.totalValue / 1000000).toFixed(1)}M</h3>
            <p>Total Value</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: '#34495e' }}>
            <span>🏦</span>
          </div>
          <div className="metric-content">
            <h3>${(stats.totalGuarantee / 1000000).toFixed(1)}M</h3>
            <p>Total Guarantee</p>
          </div>
        </div>
      </div>

      {/* Upcoming Deliveries */}
      {upcomingDeliveries.length > 0 && (
        <div className="upcoming-section">
          <h3>🚚 Upcoming Deliveries (Next 7 Days)</h3>
          <div className="upcoming-list">
            {upcomingDeliveries.map(contract => {
              const deliveryDate = new Date(contract.expected_delivery_date || contract.expectedDeliveryDate);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const daysLeft = Math.ceil((deliveryDate - today) / (24 * 60 * 60 * 1000));

              return (
                <div key={contract.id} className="upcoming-item">
                  <div className="upcoming-info">
                    <h4>{contract.supplier_name || contract.supplierName}</h4>
                    <p>Expected delivery in <strong>{daysLeft} day(s)</strong></p>
                    <small>{deliveryDate.toLocaleDateString()}</small>
                  </div>
                  <div className="upcoming-value">
                    ${parseFloat(contract.contract_value || contract.contractValue).toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Status Distribution */}
      <div className="status-distribution">
        <h3>Contract Status Distribution</h3>
        <div className="distribution-bars">
          <div className="distribution-item">
            <div className="bar-label">Active</div>
            <div className="bar-container">
              <div className="bar" style={{
                width: `${(stats.activeContracts / stats.totalContracts) * 100 || 0}%`,
                backgroundColor: '#2ecc71'
              }}></div>
            </div>
            <span className="bar-value">{stats.activeContracts}</span>
          </div>
          <div className="distribution-item">
            <div className="bar-label">Pending</div>
            <div className="bar-container">
              <div className="bar" style={{
                width: `${(stats.pendingContracts / stats.totalContracts) * 100 || 0}%`,
                backgroundColor: '#9b59b6'
              }}></div>
            </div>
            <span className="bar-value">{stats.pendingContracts}</span>
          </div>
          <div className="distribution-item">
            <div className="bar-label">Expired</div>
            <div className="bar-container">
              <div className="bar" style={{
                width: `${(stats.expiredContracts / stats.totalContracts) * 100 || 0}%`,
                backgroundColor: '#e74c3c'
              }}></div>
            </div>
            <span className="bar-value">{stats.expiredContracts}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
