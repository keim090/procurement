import React from 'react';
import { 
  FiHome, 
  FiFileText, 
  FiPlusCircle, 
  FiBarChart2, 
  FiUsers,
  FiSettings,
  FiLogOut
} from 'react-icons/fi';
import { FaFileContract } from 'react-icons/fa';
import contractLogo from '../assets/contract_logo.jpg';
import './Sidebar.css';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: <FiHome />, label: 'Dashboard' },
    { id: 'input', icon: <FiPlusCircle />, label: 'Add Contract' },
    { id: 'reports', icon: <FiBarChart2 />, label: 'Reports' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <img src={contractLogo} alt="Contract Logo" className="logo-icon" />
          <div className="logo-text">
            <h1>PROCUREMENT</h1>
            <p className="motto">Contract Management</p>
          </div>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            <span>👤</span>
          </div>
          <div className="user-details">
            <h4>Admin User</h4>
            <p>Procurement Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
