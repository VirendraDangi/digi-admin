import React, { useState, useEffect, useRef } from 'react';

function Navbar({ onLogout, adminUsername }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    setShowDropdown(false);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    window.location.href = '/';
  };

  const handleResetPassword = () => {
    setShowDropdown(false);
    alert('Reset password functionality coming soon!');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img 
          src="https://sin1.contabostorage.com/d1fa3867924f4c149226431ef8cbe8ee:digiflex/digiflex.png" 
          alt="Digiflex Logo" 
          className="navbar-logo"
        />
      </div>
      <div className="navbar-right">
        <div className="profile-container" ref={dropdownRef}>
          <button className="profile-btn" onClick={toggleDropdown}>
            <span className="profile-icon">👤</span>
          </button>
          
          {showDropdown && (
            <div className="profile-dropdown">
              <div className="dropdown-header">
                <div className="dropdown-avatar">👤</div>
                <div className="dropdown-info">
                  <p className="dropdown-name">{adminUsername}</p>
                  <p className="dropdown-role">Administrator</p>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item" onClick={handleResetPassword}>
                <span className="dropdown-icon">🔑</span>
                Reset Password
              </button>
              <button className="dropdown-item logout-item" onClick={handleLogout}>
                <span className="dropdown-icon">🚪</span>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
