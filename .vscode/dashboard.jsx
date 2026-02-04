import React, { useState, useEffect } from 'react';
import StatsCards from '../components/Dashboard/StatsCards';
import MonthlyChart from '../components/Dashboard/MonthlyChart';
import ContractsProgress from '../components/Dashboard/ContractsProgress';
import RecentContracts from '../components/Dashboard/RecentContracts';
import Messages from '../components/Dashboard/Messages';
import { FiRefreshCw, FiDownload } from 'react-icons/fi';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    monthlyEarnings: 40000,
    totalSales: 650,
    newUsers: 366,
    pendingRequests: 18
  });

  const [contracts, setContracts] = useState([
    { id: 'CON-001', customer: 'ABC Supplies', item: 'Office Furniture', status: 'Completed', amount: 15000 },
    { id: 'CON-002', customer: 'XYZ Corp', item: 'IT Equipment', status: 'Pending', amount: 25000 },
    { id: 'CON-003', customer: 'Tech Solutions', item: 'Software License', status: 'In Progress', amount: 18000 },
    { id: 'CON-004', customer: 'Global Industries', item: 'Industrial Equipment', status: 'Completed', amount: 45000 },
    { id: 'CON-005', customer: 'City Services', item: 'Maintenance Contract', status: 'Cancelled', amount: 12000 },
  ]);

  const [messages, setMessages] = useState([
    { id: 1, name: 'John Smith', message: 'Hi there! I am wondering if you can help me with the contract renewal...', time: '2 hours ago' },
    { id: 2, name: 'Sarah Johnson', message: 'Can we expedite the delivery date for order #456?', time: '4 hours ago' },
    { id: 3, name: 'Mike Wilson', message: 'Please send the advance payment guarantee document', time: '1 day ago' },
    { id: 4, name: 'Emma Davis', message: 'Contract extension request submitted', time: '2 days ago' },
  ]);

  const [servicesData, setServicesData] = useState([
    { name: 'Construction Contracts', current: 600, total: 800 },
    { name: 'IT Services', current: 500, total: 800 },
    { name: 'Office Supplies', current: 455, total: 800 },
    { name: 'Consulting Services', current: 400, total: 800 },
    { name: 'Maintenance Contracts', current: 200, total: 800 },
  ]);

  const refreshDashboard = () => {
    // Simulate API call to refresh data
    console.log('Refreshing dashboard data...');
  };

  const exportDashboard = () => {
    // Simulate export functionality
    console.log('Exporting dashboard data...');
  };

  return (
    <div className="dashboard-container">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h1><i className="fas fa-tachometer-alt"></i> Dashboard</h1>
        <div className="dashboard-actions">
          <button className="btn-action" onClick={refreshDashboard}>
            <FiRefreshCw /> Refresh
          </button>
          <button className="btn-action" onClick={exportDashboard}>
            <FiDownload /> Export
          </button>
        </div>
      </div>

      {/* Stats Cards - EXACT RuangAdmin Design */}
      <div className="stats-grid">
        <div className="stat-card earnings">
          <div className="stat-card-body">
            <div className="row align-items-center">
              <div className="col">
                <div className="stat-title">EARNINGS (MONTHLY)</div>
                <div className="stat-value">${dashboardData.monthlyEarnings.toLocaleString()}</div>
                <div className="stat-change positive">
                  <i className="fas fa-arrow-up"></i> 3.48% Since last month
                </div>
              </div>
              <div className="col-auto">
                <div className="stat-icon">
                  <i className="fas fa-dollar-sign"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="stat-card sales">
          <div className="stat-card-body">
            <div className="row align-items-center">
              <div className="col">
                <div className="stat-title">CONTRACTS</div>
                <div className="stat-value">{dashboardData.totalSales}</div>
                <div className="stat-change positive">
                  <i className="fas fa-arrow-up"></i> 12% Since last year
                </div>
              </div>
              <div className="col-auto">
                <div className="stat-icon">
                  <i className="fas fa-file-contract"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="stat-card users">
          <div className="stat-card-body">
            <div className="row align-items-center">
              <div className="col">
                <div className="stat-title">NEW SUPPLIERS</div>
                <div className="stat-value">{dashboardData.newUsers}</div>
                <div className="stat-change positive">
                  <i className="fas fa-arrow-up"></i> 20.4% Since last month
                </div>
              </div>
              <div className="col-auto">
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="stat-card pending">
          <div className="stat-card-body">
            <div className="row align-items-center">
              <div className="col">
                <div className="stat-title">PENDING REVIEW</div>
                <div className="stat-value">{dashboardData.pendingRequests}</div>
                <div className="stat-change negative">
                  <i className="fas fa-arrow-down"></i> 1.10% Since yesterday
                </div>
              </div>
              <div className="col-auto">
                <div className="stat-icon">
                  <i className="fas fa-clock"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Monthly Recap Report */}
        <div className="chart-card">
          <div className="chart-header">
            <h4><i className="fas fa-chart-bar"></i> Monthly Contract Value Report</h4>
            <div className="chart-legend">
              <span className="legend-item"><i className="fas fa-square" style={{ color: '#4e73df' }}></i> Contract Value</span>
            </div>
          </div>
          <div className="chart-body">
            <MonthlyChart />
          </div>
        </div>

        {/* Contracts Progress */}
        <div className="progress-card">
          <div className="progress-header">
            <h4><i className="fas fa-tasks"></i> Contracts by Category</h4>
          </div>
          <div className="progress-body">
            {servicesData.map((service, index) => (
              <div className="progress-item" key={index}>
                <div className="progress-info">
                  <div className="service-name">{service.name}</div>
                  <div className="service-stats">{service.current} of {service.total}</div>
                </div>
                <div className="progress">
                  <div 
                    className="progress-bar" 
                    style={{ 
                      width: `${(service.current / service.total * 100).toFixed(1)}%`,
                      backgroundColor: index === 0 ? '#4e73df' : 
                                     index === 1 ? '#1cc88a' : 
                                     index === 2 ? '#36b9cc' : 
                                     index === 3 ? '#f6c23e' : '#e74a3b'
                    }}
                  ></div>
                </div>
                <div className="progress-percent">
                  {((service.current / service.total) * 100).toFixed(1)}%
                </div>
              </div>
            ))}
            <div className="view-more-link">
              <a href="/reports">View More <i className="fas fa-chevron-right"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Contracts Table */}
      <div className="table-card">
        <div className="table-header">
          <h4><i className="fas fa-file-invoice"></i> Recent Contracts</h4>
          <a href="/contracts" className="view-more">View More <i className="fas fa-chevron-right"></i></a>
        </div>
        <div className="table-responsive">
          <table className="contracts-table">
            <thead>
              <tr>
                <th>Contract ID</th>
                <th>Supplier</th>
                <th>Contract Item</th>
                <th>Value</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map(contract => (
                <tr key={contract.id}>
                  <td><strong>{contract.id}</strong></td>
                  <td>{contract.customer}</td>
                  <td>{contract.item}</td>
                  <td>${contract.amount.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge status-${contract.status.toLowerCase().replace(' ', '-')}`}>
                      {contract.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-action btn-view" title="View Details">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="btn-action btn-edit" title="Edit">
                        <i className="fas fa-edit"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Messages from Suppliers */}
      <div className="messages-card">
        <div className="messages-header">
          <h4><i className="fas fa-comments"></i> Messages From Suppliers</h4>
          <a href="#" className="view-all">View All</a>
        </div>
        <div className="messages-body">
          {messages.map(message => (
            <div className="message-item" key={message.id}>
              <div className="message-avatar">
                <i className="fas fa-user-circle"></i>
              </div>
              <div className="message-content">
                <div className="message-header">
                  <strong>{message.name}</strong>
                  <span className="message-time">{message.time}</span>
                </div>
                <p className="message-text">{message.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;