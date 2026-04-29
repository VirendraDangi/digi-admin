import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Trash2, RefreshCw, GraduationCap, Eye } from 'lucide-react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import axios from './axiosConfig';

function LmsLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://backoffice.questdigiflex.com/api/admin/lms-leads');
      if (response.data.success) {
        setLeads(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching LMS leads:', error);
      toast.error('Failed to fetch LMS leads');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) {
      return;
    }

    try {
      const response = await axios.delete(`https://backoffice.questdigiflex.com/api/admin/lms-leads/${id}`);
      if (response.data.success) {
        toast.success('Lead deleted successfully');
        fetchLeads();
      }
    } catch (error) {
      console.error('Error deleting lead:', error);
      toast.error('Failed to delete lead');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await axios.patch(`https://backoffice.questdigiflex.com/api/admin/lms-leads/${id}/status`, {
        status: newStatus
      });
      if (response.data.success) {
        toast.success('Status updated successfully');
        fetchLeads();
        if (selectedLead && selectedLead.id === id) {
          setSelectedLead({ ...selectedLead, status: newStatus });
        }
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  const openModal = (lead) => {
    setSelectedLead(lead);
  };

  const closeModal = () => {
    setSelectedLead(null);
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      new: '#3b82f6',
      contacted: '#eab308',
      demo_scheduled: '#a855f7',
      converted: '#10b981',
      rejected: '#ef4444'
    };

    return (
      <span style={{
        background: statusColors[status] || '#6b7280',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '11px',
        fontWeight: '600',
        textTransform: 'uppercase'
      }}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar activeMenu="lms-leads" />
      
      <div className="dashboard-content">
        <div className="content-header">
          <div className="header-title">
            <h1>
              <GraduationCap size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />
              LMS Demo Requests
            </h1>
            <span className="enquiry-count">{leads.length} Total Leads</span>
          </div>
          <button onClick={fetchLeads} className="refresh-btn" disabled={loading}>
            <RefreshCw size={16} style={{ marginRight: '6px' }} />
            Refresh
          </button>
        </div>

        <div className="table-container">
          {loading ? (
            <div className="loading-container">
              <p>Loading leads...</p>
            </div>
          ) : (
            <table className="enquiries-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>NAME</th>
                  <th>COMPANY</th>
                  <th>EMAIL</th>
                  <th>PHONE</th>
                  <th>TEAM SIZE</th>
                  <th>REQUIREMENT</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="no-data">No LMS leads found</td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id}>
                      <td data-label="ID">{lead.id}</td>
                      <td data-label="Name">{lead.full_name}</td>
                      <td data-label="Company">{lead.company || 'N/A'}</td>
                      <td data-label="Email" style={{overflowWrap:"break-word"}}>{lead.email}</td>
                      <td data-label="Phone">{lead.phone}</td>
                      <td data-label="Team Size">{lead.team_size || 'N/A'}</td>
                      <td data-label="Requirement">{lead.requirement || 'N/A'}</td>
                      <td data-label="Status">{getStatusBadge(lead.status)}</td>
                      <td data-label="Actions">
                        <div className="action-buttons">
                          <button
                            onClick={() => openModal(lead)}
                            className="icon-btn view-btn"
                            title="View Details"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(lead.id)}
                            className="icon-btn delete-btn"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {selectedLead && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Lead Details</h2>
              <button onClick={closeModal} className="close-btn">✕</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <strong>ID:</strong>
                <span>{selectedLead.id}</span>
              </div>
              <div className="detail-row">
                <strong>Full Name:</strong>
                <span>{selectedLead.full_name}</span>
              </div>
              <div className="detail-row">
                <strong>Company:</strong>
                <span>{selectedLead.company || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Email:</strong>
                <span>{selectedLead.email}</span>
              </div>
              <div className="detail-row">
                <strong>Phone:</strong>
                <span>{selectedLead.phone}</span>
              </div>
              <div className="detail-row">
                <strong>Team Size:</strong>
                <span>{selectedLead.team_size || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Requirement:</strong>
                <span>{selectedLead.requirement || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Comments:</strong>
                <span>{selectedLead.comments || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Status:</strong>
                <span>{getStatusBadge(selectedLead.status)}</span>
              </div>
              <div className="detail-row">
                <strong>Submitted On:</strong>
                <span>{formatDate(selectedLead.created_at)}</span>
              </div>
              <div className="detail-row">
                <strong>Change Status:</strong>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => handleStatusChange(selectedLead.id, 'new')}
                    className="status-btn"
                    style={{ background: '#3b82f6' }}
                  >
                    New
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedLead.id, 'contacted')}
                    className="status-btn"
                    style={{ background: '#eab308' }}
                  >
                    Contacted
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedLead.id, 'demo_scheduled')}
                    className="status-btn"
                    style={{ background: '#a855f7' }}
                  >
                    Demo Scheduled
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedLead.id, 'converted')}
                    className="status-btn"
                    style={{ background: '#10b981' }}
                  >
                    Converted
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedLead.id, 'rejected')}
                    className="status-btn"
                    style={{ background: '#ef4444' }}
                  >
                    Rejected
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LmsLeads;
