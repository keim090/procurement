import React, { useState } from 'react';
import { FiBell, FiSearch, FiUser, FiChevronDown } from 'react-icons/fi';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <header className="header">
      <div className="header-left">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search contracts, suppliers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      <div className="header-right">
        <button className="notification-btn">
          <FiBell />
          <span className="notification-badge">3</span>
        </button>
        
        <div className="user-dropdown">
          <div className="user-avatar">
            <FiUser />
          </div>
          <span className="user-name">John Doe</span>
          <FiChevronDown />
        </div>
      </div>
    </header>
  );
};

export default Header;