import React, { useState, useEffect } from 'react';
import axios from './axiosConfig';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Briefcase, RefreshCw, Plus, Edit2, Power, Trash2, Loader } from 'lucide-react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    experience: '',
    salary: '',
    description: '',
    is_active: true
  });
  const adminUsername = localStorage.getItem('adminUsername');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/');
      return;
    }
    fetchJobs();
  }, [navigate]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://backoffice.questdigiflex.com/api/admin/jobs');
      setJobs(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error fetching jobs. Please check if backend is running.');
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
      year: 'numeric'
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    window.location.href = '/';
  };

  const openCreateModal = () => {
    setEditingJob(null);
    setFormData({
      title: '',
      department: '',
      location: '',
      type: 'Full-time',
      experience: '',
      salary: '',
      description: '',
      is_active: true
    });
    setShowModal(true);
  };

  const openEditModal = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title || '',
      department: job.department || '',
      location: job.location || '',
      type: job.type || 'Full-time',
      experience: job.experience || '',
      salary: job.salary || '',
      description: job.description || '',
      is_active: job.is_active
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingJob(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingJob) {
        // Update existing job
        const response = await axios.put(
          `https://backoffice.questdigiflex.com/api/admin/jobs/${editingJob.id}`,
          formData
        );
        
        if (response.data.success) {
          setJobs(jobs.map(job => 
            job.id === editingJob.id ? { ...job, ...formData } : job
          ));
          toast.success('Job updated successfully!', {
            position: "top-right",
            autoClose: 2000,
          });
          closeModal();
        }
      } else {
        // Create new job
        const response = await axios.post(
          'https://backoffice.questdigiflex.com/api/admin/jobs',
          formData
        );
        
        if (response.data.success) {
          fetchJobs(); // Refresh the list
          toast.success('Job created successfully!', {
            position: "top-right",
            autoClose: 2000,
          });
          closeModal();
        }
      }
    } catch (err) {
      console.error('Error saving job:', err);
      toast.error('Failed to save job. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleToggleActive = async (id) => {
    try {
      const response = await axios.patch(
        `https://backoffice.questdigiflex.com/api/admin/jobs/${id}/toggle`
      );
      
      if (response.data.success) {
        setJobs(jobs.map(job => 
          job.id === id ? { ...job, is_active: !job.is_active } : job
        ));
        toast.success('Job status updated!', {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error('Error toggling job status:', err);
      toast.error('Failed to update status. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job? All related applications will also be deleted.')) {
      return;
    }

    try {
      const response = await axios.delete(
        `https://backoffice.questdigiflex.com/api/admin/jobs/${id}`
      );
      
      if (response.data.success) {
        setJobs(jobs.filter(job => job.id !== id));
        toast.success('Job deleted successfully!', {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      console.error('Error deleting job:', err);
      toast.error('Failed to delete job. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  if (loading) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="jobs" />
        <div className="dashboard-content">
          <div className="loading-container">
            <Loader className="spinner-icon" size={40} />
            <p>Loading jobs...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
        <Sidebar activeMenu="jobs" />
        <div className="dashboard-content">
          <div className="error-container">
            <h2>⚠️ Error</h2>
            <p>{error}</p>
            <button onClick={fetchJobs} className="retry-btn">Retry</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="dashboard">
      <ToastContainer />
      <Navbar onLogout={handleLogout} adminUsername={adminUsername} />
      <Sidebar activeMenu="jobs" />
      
      <div className="dashboard-content">
        <div className="content-header">
          <div className="header-title">
            <h1><Briefcase size={28} style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />Job Postings</h1>
            <span className="enquiry-count">{jobs.length} Total Jobs</span>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={openCreateModal} className="create-btn">
              <Plus size={16} style={{ marginRight: '6px' }} />
              Create Job
            </button>
            <button onClick={fetchJobs} className="refresh-btn">
              <RefreshCw size={16} style={{ marginRight: '6px' }} />
              Refresh
            </button>
          </div>
        </div>

        <div className="table-container">
          <table className="enquiries-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Department</th>
                <th>Location</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-data">No jobs found. Create your first job posting!</td>
                </tr>
              ) : (
                jobs.map((job) => (
                  <tr key={job.id}>
                    <td data-label="ID">{job.id}</td>
                    <td data-label="Title">{job.title}</td>
                    <td data-label="Department">{job.department || 'N/A'}</td>
                    <td data-label="Location">{job.location || 'N/A'}</td>
                    <td data-label="Type">{job.type || 'N/A'}</td>
                    <td data-label="Status">
                      <span className={`status-badge ${job.is_active ? 'active' : 'inactive'}`}>
                        {job.is_active ? '✓ Active' : '✕ Inactive'}
                      </span>
                    </td>
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <button 
                          onClick={() => openEditModal(job)}
                          className="icon-btn edit-btn"
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleToggleActive(job.id)}
                          className={`icon-btn ${job.is_active ? 'inactive-btn' : 'active-btn'}`}
                          title={job.is_active ? 'Deactivate' : 'Activate'}
                        >
                          <Power size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(job.id)}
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

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content job-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingJob ? 'Edit Job' : 'Create New Job'}</h2>
              <button onClick={closeModal} className="close-btn">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="job-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Job Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Full Stack Developer"
                  />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    placeholder="e.g. Engineering"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Remote, Hybrid, Mumbai"
                  />
                </div>
                <div className="form-group">
                  <label>Job Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Experience</label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    placeholder="e.g. 2-5 years"
                  />
                </div>
                <div className="form-group">
                  <label>Salary</label>
                  <input
                    type="text"
                    name="salary"
                    value={formData.salary}
                    onChange={handleInputChange}
                    placeholder="e.g. ₹8-15 LPA"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Job Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Enter detailed job description..."
                />
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleInputChange}
                  />
                  <span>Active (visible to applicants)</span>
                </label>
              </div>

              <div className="form-actions">
                <button type="button" onClick={closeModal} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  {editingJob ? 'Update Job' : 'Create Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Jobs;
