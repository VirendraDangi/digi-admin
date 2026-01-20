import React from 'react';

function Sidebar({ activeMenu }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        <div className={`sidebar-item ${activeMenu === 'enquiries' ? 'active' : ''}`}>
          <span className="sidebar-icon">📋</span>
          <span className="sidebar-text">Enquiries</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
