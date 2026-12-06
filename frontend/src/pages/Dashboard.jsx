
import React from "react";

const Dashboard = () => {
  return (
    <div className="dashboard-container">

      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <h1>Welcome to NSS Portal</h1>
        <p>
          Manage NSS documents, activities and volunteer
          records in one place.
        </p>
      </div>

      {/* Dashboard Statistics */}
      <div className="dashboard-stats">

        <div className="stat-card">
          <div className="stat-icon">📄</div>
          <h3>Total Documents</h3>
          <h2>—</h2>
          <p>Documents uploaded</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <h3>Total Volunteers</h3>
          <h2>—</h2>
          <p>Registered volunteers</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <h3>Total Activities</h3>
          <h2>—</h2>
          <p>NSS activities</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <h3>Pending Requests</h3>
          <h2>—</h2>
          <p>Awaiting approval</p>
        </div>

      </div>

      {/* Quick Access */}
      <div className="dashboard-section">
        <h2>Quick Access</h2>

        <div className="quick-access-grid">

          <div className="quick-card">
            <span>📤</span>
            <h3>Upload Documents</h3>
            <p>Upload and manage NSS documents.</p>
          </div>

          <div className="quick-card">
            <span>📁</span>
            <h3>View Documents</h3>
            <p>Access your uploaded documents.</p>
          </div>

          <div className="quick-card">
            <span>👥</span>
            <h3>Volunteers</h3>
            <p>View and manage volunteer records.</p>
          </div>

          <div className="quick-card">
            <span>📅</span>
            <h3>Activities</h3>
            <p>Manage NSS events and activities.</p>
          </div>

        </div>
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <p>No recent activities to display.</p>
      </div>

    </div>
  );
};

export default Dashboard;
