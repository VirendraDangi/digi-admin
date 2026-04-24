import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import DigiflexLmsLanding from './LmsLanding';

function Lms() {
  return (
    <div className="admin-container">
      <Navbar />
      <div className="main-layout">
        <Sidebar activeMenu="lms" />
        <main className="content-area" style={{ padding: 0, overflow: 'auto' }}>
          <DigiflexLmsLanding />
        </main>
      </div>
    </div>
  );
}

export default Lms;
