import React, { useState, useEffect } from 'react';
import axios from './axiosConfig';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FileText, RefreshCw, Eye, Download, Trash2, Loader } from 'lucide-react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function JobApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const adminUsername = localStorage.getItem('adminUsername');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/');
      return;
    }
    fetchApplications();
  }, [navigate]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://backoffice.questdigiflex.com/api/admin/applications');
      setApplications(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error fetching applications. Please check if backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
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

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: '#f59e0b',
      reviewed: '#3b82f6',
      accepted: '#10b981',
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
        {status}
      </span>
    );
  };

  const openModal = (application) => {
    setSelectedApplication(application);
  };

  const closeModal = () => {
    setSelectedApplication(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    window.location.href = '/';
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await axios.patch(
        `https://backoffice.questdigiflex.com/api/admin/applications/${id}/status`,
        { status: newStatus }
      );
      
      if (response.data.success) {
        setApplications(applications.map(app => 
          app.id === id ? { ...app, status: newStatus } : app
        ));
        toast.success('Status updated successfully!', {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error('Error updating status:', err);
      toast.error('Failed to update status. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleDownloadResume = async (id, filename) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get(
        `https://backoffice.questdigiflex.com/api/admin/applications/${id}/resume`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      if (response.data.success && response.data.url) {
        // Open S3 URL in new tab for download
        window.open(response.data.url, '_blank');
        
        toast.success('Resume opened in new tab!', {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error('Error downloading resume:', err);
      toast.error('Failed to download resume. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return;
    }

    try {
      const response = await axios.delete(
        `https://backoffice.questdigiflex.com/api/admin/applications/${id}`
      );
      
      if (response.data.success) {
        setApplications(applications.filter(app => app.id !== id));
        toast.success('Application deleted successfully!', {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error('Error deleting application:', err);
      toast.error('Failed to delete application. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  if (loading) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="applications" />
        <div className="dashboard-content">
          <div className="loading-container">
            <Loader className="spinner-icon" size={40} />
            <p>Loading applications...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="applications" />
        <div className="dashboard-content">
          <div className="error-container">
            <h2>⚠️ Error</h2>
            <p>{error}</p>
            <button onClick={fetchApplications} className="retry-btn">Retry</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="dashboard">
      <ToastContainer />
      <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
      <Sidebar activeMenu="applications" />
      
      <div className="dashboard-content">
        <div className="content-header">
          <div className="header-title">
            <h1><FileText size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />Job Applications</h1>
            <span className="enquiry-count">{applications.length} Total Applications</span>
          </div>
          <button onClick={fetchApplications} className="refresh-btn">
            <RefreshCw size={16} style={{ marginRight: '6px' }} />
            Refresh
          </button>
        </div>

        <div className="table-container">
          <table className="enquiries-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Job Title</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-data">No applications found</td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app.id}>
                    <td data-label="ID">{app.id}</td>
                    <td data-label="Name">{app.full_name}</td>
                    <td data-label="Job Title">{app.job_title || 'N/A'}</td>
                    <td data-label="Email" style={{overflowWrap:"break-word"}}>{app.email}</td>
                    <td data-label="Phone">{app.phone}</td>
                    <td data-label="Status">{getStatusBadge(app.status)}</td>
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <button 
                          onClick={() => openModal(app)}
                          className="icon-btn view-btn"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          onClick={() => handleDownloadResume(app.id, app.resume_filename)}
                          className="icon-btn download-btn"
                          title="Download Resume"
                        >
                          <Download size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(app.id)}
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
        </div>
      </div>

      {selectedApplication && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Application Details</h2>
              <button onClick={closeModal} className="close-btn">✕</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <strong>ID:</strong>
                <span>{selectedApplication.id}</span>
              </div>
              <div className="detail-row">
                <strong>Full Name:</strong>
                <span>{selectedApplication.full_name}</span>
              </div>
              <div className="detail-row">
                <strong>Email:</strong>
                <span>{selectedApplication.email}</span>
              </div>
              <div className="detail-row">
                <strong>Phone:</strong>
                <span>{selectedApplication.phone}</span>
              </div>
              <div className="detail-row">
                <strong>Job Title:</strong>
                <span>{selectedApplication.job_title || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Experience:</strong>
                <span>{selectedApplication.experience || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>LinkedIn:</strong>
                <span>{selectedApplication.linkedin_url || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Portfolio:</strong>
                <span>{selectedApplication.portfolio_url || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Cover Letter:</strong>
                <span>{selectedApplication.cover_letter || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Status:</strong>
                <span>{getStatusBadge(selectedApplication.status)}</span>
              </div>
              <div className="detail-row">
                <strong>Applied On:</strong>
                <span>{formatDate(selectedApplication.applied_date)}</span>
              </div>
              <div className="detail-row">
                <strong>Change Status:</strong>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => handleStatusChange(selectedApplication.id, 'pending')}
                    className="status-btn status-pending"
                  >
                    Pending
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedApplication.id, 'reviewed')}
                    className="status-btn status-reviewed"
                  >
                    Reviewed
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedApplication.id, 'accepted')}
                    className="status-btn status-accepted"
                  >
                    Accepted
                  </button>
                  <button 
                    onClick={() => handleStatusChange(selectedApplication.id, 'rejected')}
                    className="status-btn status-rejected"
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

export default JobApplications;
