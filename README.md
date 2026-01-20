# Admin Panel - Enquiry Management

React-based admin panel with login authentication to view and manage enquiries.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd admin-panel
   npm install
   ```

2. **Start Backend Server**
   Make sure your backend is running on port 9001:
   ```bash
   cd ..
   node index.js
   ```

3. **Start Admin Panel**
   ```bash
   npm start
   ```

   Admin panel will run on: **http://localhost:3000**

## Login Credentials

```
Username: admin
Password: admin123
```

## Features

- 🔐 Secure login authentication
- ✅ View all enquiries in a clean table format
- ✅ Detailed view of each enquiry in a modal
- ✅ Real-time data fetching from backend
- ✅ Logout functionality
- ✅ Session persistence (stays logged in on refresh)
- ✅ Responsive design
- ✅ Beautiful UI with gradient background
- ✅ Refresh functionality

## Tech Stack

- React 18
- Axios for API calls
- CSS3 for styling
- LocalStorage for session management
- Backend API: http://localhost:9001

## API Endpoints

The admin panel uses these endpoints:
```
POST http://localhost:9001/api/admin/login
GET  http://localhost:9001/api/admin/enquiries
```

## Notes

- Backend must be running on port 9001
- Admin panel runs on port 3000 (different URL)
- CORS is enabled in backend for cross-origin requests
- Login credentials are stored in backend (can be changed in index.js)
