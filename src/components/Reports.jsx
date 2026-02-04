import React, { useState } from 'react';
import './Reports.css';

const Reports = ({ contracts }) => {
  const [filterStatus, setFilterStatus] = useState('All');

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

  const getStatusColor = (status) => {
    const colors = {
      'Open': '#4CAF50',
      'Order': '#2196F3',
      'Order Delivery': '#FF9800',
      'Closed': '#9C27B0',
      'Contract expired': '#F44336',
      'Self closed': '#808080'
    };
    return colors[status] || '#999';
  };

  const filteredContracts = filterStatus === 'All' 
    ? contracts 
    : contracts.filter(c => getContractStatus(c) === filterStatus);

  // Get unique suppliers
  const suppliers = [...new Set(contracts.map(c => c.supplierName))];

  // Get unique banks
  const banks = [...new Set(contracts.map(c => c.advancePaymentBank).filter(b => b))];

  // Calculate summary statistics
  const totalContracts = contracts.length;
  const openContracts = contracts.filter(c => getContractStatus(c) === 'Open').length;
  const closedContracts = contracts.filter(c => getContractStatus(c) === 'Closed').length;
  const expiredContracts = contracts.filter(c => getContractStatus(c) === 'Contract expired').length;
  const selfClosedContracts = contracts.filter(c => getContractStatus(c) === 'Self closed').length;
  const totalValue = contracts.reduce((sum, c) => sum + (parseFloat(c.contractValue) || 0), 0);
  const totalGuarantee = contracts.reduce((sum, c) => sum + (parseFloat(c.advancePaymentValue) || 0), 0);

  return (
    <div className="reports-container">
      <h2>Reports & Analytics</h2>

      {/* Summary Section */}
      <div className="summary-section">
        <h3>Contract Status Summary</h3>
        <div className="summary-grid">
          <div className="summary-card">
            <div className="card-number">{totalContracts}</div>
            <div className="card-label">Total Contracts</div>
          </div>
          <div className="summary-card open">
            <div className="card-number">{openContracts}</div>
            <div className="card-label">Open Contracts</div>
          </div>
          <div className="summary-card closed">
            <div className="card-number">{closedContracts}</div>
            <div className="card-label">Closed Contracts</div>
          </div>
          <div className="summary-card delivery">
            <div className="card-number">{contracts.filter(c => getContractStatus(c) === 'Order Delivery').length}</div>
            <div className="card-label">Order Delivery</div>
          </div>
          <div className="summary-card expired">
            <div className="card-number">{expiredContracts}</div>
            <div className="card-label">Contract Expired</div>
          </div>
          <div className="summary-card selfclosed">
            <div className="card-number">{selfClosedContracts}</div>
            <div className="card-label">Self Closed</div>
          </div>
          <div className="summary-card">
            <div className="card-number">${(totalValue / 1000000).toFixed(1)}M</div>
            <div className="card-label">Total Value</div>
          </div>
          <div className="summary-card">
            <div className="card-number">${(totalGuarantee / 1000000).toFixed(1)}M</div>
            <div className="card-label">Total Guarantee</div>
          </div>
        </div>
      </div>

      {/* Contract List Section */}
      <div className="contracts-list-section">
        <h3>Contracts Details</h3>
        <div className="filter-controls">
          <label>Filter by Status: </label>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="All">All</option>
            <option value="Open">Open</option>
            <option value="Order">Order</option>
            <option value="Order Delivery">Order Delivery</option>
            <option value="Closed">Closed</option>
            <option value="Contract expired">Contract Expired</option>
            <option value="Self closed">Self Closed</option>
          </select>
        </div>

        {filteredContracts.length > 0 ? (
          <div className="contracts-table-wrapper">
            <table className="contracts-table">
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Contract Date</th>
                  <th>Commencement</th>
                  <th>Delivery Date</th>
                  <th>Contract Value</th>
                  <th>Bank</th>
                  <th>Guarantee</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map(contract => {
                  const status = getContractStatus(contract);
                  return (
                    <tr key={contract.id}>
                      <td><strong>{contract.supplierName}</strong></td>
                      <td>{new Date(contract.contractDate).toLocaleDateString()}</td>
                      <td>{new Date(contract.commencementDate).toLocaleDateString()}</td>
                      <td>{new Date(contract.expectedDeliveryDate).toLocaleDateString()}</td>
                      <td>${parseFloat(contract.contractValue).toLocaleString()}</td>
                      <td>{contract.advancePaymentBank}</td>
                      <td>${parseFloat(contract.advancePaymentValue).toLocaleString()}</td>
                      <td>
                        <span className="status-badge" style={{ backgroundColor: getStatusColor(status) }}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="no-data">No contracts found</p>
        )}
      </div>

      {/* Supplier List Section */}
      <div className="suppliers-section">
        <h3>Supplier List</h3>
        {suppliers.length > 0 ? (
          <div className="list-container">
            {suppliers.map((supplier, index) => {
              const supplierContracts = contracts.filter(c => c.supplierName === supplier);
              const totalSupplierValue = supplierContracts.reduce((sum, c) => sum + parseFloat(c.contractValue || 0), 0);
              return (
                <div key={index} className="list-item">
                  <strong>{supplier}</strong>
                  <div className="list-item-details">
                    <span>Contracts: {supplierContracts.length}</span>
                    <span>Total Value: ${totalSupplierValue.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="no-data">No suppliers found</p>
        )}
      </div>

      {/* Bank List Section */}
      <div className="banks-section">
        <h3>Banks Information</h3>
        {banks.length > 0 ? (
          <div className="list-container">
            {banks.map((bank, index) => {
              const bankContracts = contracts.filter(c => c.advancePaymentBank === bank);
              const totalBankGuarantee = bankContracts.reduce((sum, c) => sum + parseFloat(c.advancePaymentValue || 0), 0);
              return (
                <div key={index} className="list-item">
                  <strong>{bank}</strong>
                  <div className="list-item-details">
                    <span>Guarantees Issued: {bankContracts.length}</span>
                    <span>Total Guarantee Value: ${totalBankGuarantee.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="no-data">No banks found</p>
        )}
      </div>
    </div>
  );
};

export default Reports;
