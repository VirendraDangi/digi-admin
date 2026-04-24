import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Briefcase, FileText, Mail, Users } from 'lucide-react';

function Sidebar({ activeMenu }) {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        <div 
          className={`sidebar-item ${activeMenu === 'enquiries' ? 'active' : ''}`}
          onClick={() => navigate('/dashboard')}
        >
          <MessageSquare size={18} className="sidebar-icon" />
          <span className="sidebar-text">Enquiries</span>
        </div>
        <div 
          className={`sidebar-item ${activeMenu === 'jobs' ? 'active' : ''}`}
          onClick={() => navigate('/jobs')}
        >
          <Briefcase size={18} className="sidebar-icon" />
          <span className="sidebar-text">Jobs</span>
        </div>
        <div 
          className={`sidebar-item ${activeMenu === 'applications' ? 'active' : ''}`}
          onClick={() => navigate('/applications')}
        >
          <FileText size={18} className="sidebar-icon" />
          <span className="sidebar-text">Applications</span>
        </div>
        <div 
          className={`sidebar-item ${activeMenu === 'messages' ? 'active' : ''}`}
          onClick={() => navigate('/messages')}
        >
          <Mail size={18} className="sidebar-icon" />
          <span className="sidebar-text">Messages</span>
        </div>
        <div 
          className={`sidebar-item ${activeMenu === 'lms-leads' ? 'active' : ''}`}
          onClick={() => navigate('/lms-leads')}
        >
          <Users size={18} className="sidebar-icon" />
          <span className="sidebar-text">LMS Leads</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
