import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiFileText, 
  FiPlusCircle, 
  FiBarChart2, 
  FiUsers,
  FiSettings 
} from 'react-icons/fi';
import { FaFileContract } from 'react-icons/fa';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { path: '/contracts', icon: <FiFileText />, label: 'Contracts' },
    { path: '/add-contract', icon: <FiPlusCircle />, label: 'Add Contract' },
    { path: '/reports', icon: <FiBarChart2 />, label: 'Reports' },
    { path: '/suppliers', icon: <FiUsers />, label: 'Suppliers' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <FaFileContract className="logo-icon" />
          <div>
            <h1>PROCUREMENT</h1>
            <p className="motto">Contract Management</p>
          </div>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            <FiSettings />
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