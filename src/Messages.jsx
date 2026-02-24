import React, { useState, useEffect } from 'react';
import axios from './axiosConfig';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Mail, RefreshCw, Eye, Trash2, Loader, Filter } from 'lucide-react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const adminUsername = localStorage.getItem('adminUsername');
  const navigate = useNavigate();

  const INQUIRY_TYPES = ['all', 'general', 'support', 'sales', 'partnership'];

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/');
      return;
    }
    fetchMessages(filterType);
  }, [navigate, filterType]);

  const fetchMessages = async (type) => {
    try {
      setLoading(true);
        const url = type === 'all' 
          ? 'https://backoffice.questdigiflex.com/api/admin/messages'
          : `https://backoffice.questdigiflex.com/api/admin/messages?inquiryType=${type}`;

      // const url = type === 'all'
      //   ? 'http://localhost:9001/api/admin/messages'
      //   : `http://localhost:9001/api/admin/messages?inquiryType=${type}`;



      const response = await axios.get(url);
      setMessages(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error fetching messages. Please check if backend is running.');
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

  const getInquiryTypeBadge = (type) => {
    const typeColors = {
      general: '#8b5cf6',
      support: '#3b82f6',
      sales: '#10b981',
      partnership: '#f59e0b'
    };
    return (
      <span style={{
        background: typeColors[type] || '#6b7280',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '11px',
        fontWeight: '600',
        textTransform: 'uppercase'
      }}>
        {type}
      </span>
    );
  };

  const openModal = (message) => {
    setSelectedMessage(message);
  };

  const closeModal = () => {
    setSelectedMessage(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    window.location.href = '/';
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return;
    }

    try {
        const response = await axios.delete(
          `https://backoffice.questdigiflex.com/api/admin/messages/${id}`
        );

      // const response = await axios.delete(
      //   `http://localhost:9001/api/admin/messages/${id}`
      // );

      if (response.data.success) {
        setMessages(messages.filter(msg => msg.id !== id));
        toast.success('Message deleted successfully!', {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error('Error deleting message:', err);
      toast.error('Failed to delete message. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  if (loading) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="messages" />
        <div className="dashboard-content">
          <div className="loading-container">
            <Loader className="spinner-icon" size={40} />
            <p>Loading messages...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="messages" />
        <div className="dashboard-content">
          <div className="error-container">
            <h2>⚠️ Error</h2>
            <p>{error}</p>
            <button onClick={() => fetchMessages(filterType)} className="retry-btn">Retry</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="dashboard">
      <ToastContainer />
      <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
      <Sidebar activeMenu="messages" />

      <div className="dashboard-content">
        <div className="content-header">
          <div className="header-title">
            <h1><Mail size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />Contact Messages</h1>
            <span className="enquiry-count">{messages.length} Total Messages</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div className="filter-container" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Filter size={16} style={{ color: '#6b7280' }} />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="filter-select"
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  backgroundColor: '#ffffff',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                {INQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <button onClick={() => fetchMessages(filterType)} className="refresh-btn">
              <RefreshCw size={16} style={{ marginRight: '6px' }} />
              Refresh
            </button>
          </div>
        </div>

        <div className="table-container messages-table-container">
          <table className="enquiries-table messages-table">
            <thead>
              <tr>
                <th className="col-id">ID</th>
                <th className="col-name">Name</th>
                <th className="col-email">Email</th>
                <th className="col-subject">Subject</th>
                <th className="col-type">EnquiryType</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-data">No messages found</td>
                </tr>
              ) : (
                messages.map((message) => (
                  <tr key={message.id}>
                    <td data-label="ID" className="col-id">{message.id}</td>
                    <td data-label="Name" className="col-name">{message.name}</td>
                    <td data-label="Email" className="col-email" style={{ overflowWrap: "break-word" }}>{message.email}</td>
                    <td data-label="Subject" className="col-subject"><span className="subject-text">{message.subject}</span></td>
                    <td data-label="Type" className="col-type">{getInquiryTypeBadge(message.inquiryType)}</td>
                    <td data-label="Actions" className="col-actions">
                      <div className="action-buttons">
                        <button
                          onClick={() => openModal(message)}
                          className="icon-btn view-btn"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(message.id)}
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

      {selectedMessage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Message Details</h2>
              <button onClick={closeModal} className="close-btn">✕</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <strong>ID:</strong>
                <span>{selectedMessage.id}</span>
              </div>
              <div className="detail-row">
                <strong>Name:</strong>
                <span>{selectedMessage.name}</span>
              </div>
              <div className="detail-row">
                <strong>Email:</strong>
                <span>{selectedMessage.email}</span>
              </div>
              <div className="detail-row">
                <strong>Subject:</strong>
                <span>{selectedMessage.subject}</span>
              </div>
              <div className="detail-row">
                <strong>Inquiry Type:</strong>
                <span>{getInquiryTypeBadge(selectedMessage.inquiryType)}</span>
              </div>
              <div className="detail-row">
                <strong>Message:</strong>
                <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {selectedMessage.message}
                </span>
              </div>
              <div className="detail-row">
                <strong>Submitted On:</strong>
                <span>{formatDate(selectedMessage.created_at)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Messages;
