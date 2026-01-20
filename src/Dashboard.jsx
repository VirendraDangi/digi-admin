import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

// Setup axios interceptor to add JWT token to all requests
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Setup axios interceptor to handle 401 errors
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUsername');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

function Dashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const adminUsername = localStorage.getItem('adminUsername');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/');
      return;
    }
    fetchEnquiries();
  }, [navigate]);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://backoffice.questdigiflex.com/api/admin/enquiries');
      setEnquiries(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error fetching enquiries. Please check if backend is running.');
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

  const openModal = (enquiry) => {
    setSelectedEnquiry(enquiry);
  };

  const closeModal = () => {
    setSelectedEnquiry(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    window.location.href = '/';
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this enquiry?')) {
      return;
    }

    try {
      const response = await axios.delete(`https://backoffice.questdigiflex.com/api/admin/enquiries/${id}`);
      
      if (response.data.success) {
        // Remove from local state
        setEnquiries(enquiries.filter(enquiry => enquiry.id !== id));
        toast.success('Enquiry deleted successfully!', {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error('Error deleting enquiry:', err);
      toast.error('Failed to delete enquiry. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  if (loading) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="enquiries" />
        <div className="dashboard-content">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading enquiries...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="enquiries" />
        <div className="dashboard-content">
          <div className="error-container">
            <h2>⚠️ Error</h2>
            <p>{error}</p>
            <button onClick={fetchEnquiries} className="retry-btn">Retry</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="dashboard">
      <ToastContainer />
      <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
      <Sidebar activeMenu="enquiries" />
      
      <div className="dashboard-content">
        <div className="content-header">
          <div className="header-title">
            <h1>📋 Enquiries Management</h1>
            <span className="enquiry-count">{enquiries.length} Total Enquiries</span>
          </div>
          <button onClick={fetchEnquiries} className="refresh-btn">🔄 Refresh</button>
        </div>

        <div className="table-container">
          <table className="enquiries-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-data">No enquiries found</td>
                </tr>
              ) : (
                enquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td data-label="ID">{enquiry.id}</td>
                    <td data-label="Name">{enquiry.fullName}</td>
                    <td data-label="Phone">{enquiry.phone || 'N/A'}</td>
                    <td data-label="Email">{enquiry.email}</td>
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <button 
                          onClick={() => openModal(enquiry)}
                          className="view-btn"
                        >
                          View Details
                        </button>
                        <button 
                          onClick={() => handleDelete(enquiry.id)}
                          className="delete-btn"
                        >
                          Delete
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

      {selectedEnquiry && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Enquiry Details</h2>
              <button onClick={closeModal} className="close-btn">✕</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <strong>ID:</strong>
                <span>{selectedEnquiry.id}</span>
              </div>
              <div className="detail-row">
                <strong>Full Name:</strong>
                <span>{selectedEnquiry.fullName}</span>
              </div>
              <div className="detail-row">
                <strong>Email:</strong>
                <span>{selectedEnquiry.email}</span>
              </div>
              <div className="detail-row">
                <strong>Phone:</strong>
                <span>{selectedEnquiry.phone || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Platform:</strong>
                <span>{selectedEnquiry.platform || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Platform Detail:</strong>
                <span>{selectedEnquiry.platformDetail || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Available Time:</strong>
                <span>{selectedEnquiry.available_time || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>City:</strong>
                <span>{selectedEnquiry.city || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Enquiry For:</strong>
                <span>{selectedEnquiry.enquiryFor || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Reference Website:</strong>
                <span>{selectedEnquiry.referenceWebsite || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Comments:</strong>
                <span>{selectedEnquiry.comments || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>Terms Accepted:</strong>
                <span>{selectedEnquiry.acceptTerms ? '✅ Yes' : '❌ No'}</span>
              </div>
              <div className="detail-row">
                <strong>Submitted On:</strong>
                <span>{formatDate(selectedEnquiry.created_at)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

