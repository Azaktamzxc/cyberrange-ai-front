import './App.css';

function App() {
  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">🛡️</div>
            <span className="logo-text">CyberRange AI</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Dashboard</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">🔍</span>
            <span className="nav-text">Threat Analysis</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">🛡️</span>
            <span className="nav-text">Security Center</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">📈</span>
            <span className="nav-text">Reports</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">⚙️</span>
            <span className="nav-text">Settings</span>
          </div>
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">JD</div>
            <div className="user-info">
              <div className="user-name">John Doe</div>
              <div className="user-role">Security Analyst</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <header className="main-header">
          <h1>Security Dashboard</h1>
          <div className="header-actions">
            <button className="btn-secondary">Export Report</button>
            <button className="btn-primary">New Scan</button>
          </div>
        </header>

        <div className="dashboard-grid">
          {/* Security Metrics */}
          <div className="metric-card">
            <div className="metric-header">
              <h3>Active Threats</h3>
              <span className="metric-trend up">+12%</span>
            </div>
            <div className="metric-value">47</div>
            <div className="metric-chart">
              <div className="chart-bar" style={{height: '60%'}}></div>
              <div className="chart-bar" style={{height: '80%'}}></div>
              <div className="chart-bar" style={{height: '45%'}}></div>
              <div className="chart-bar" style={{height: '90%'}}></div>
              <div className="chart-bar" style={{height: '70%'}}></div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <h3>Vulnerabilities</h3>
              <span className="metric-trend down">-8%</span>
            </div>
            <div className="metric-value">23</div>
            <div className="metric-chart">
              <div className="chart-bar" style={{height: '40%'}}></div>
              <div className="chart-bar" style={{height: '65%'}}></div>
              <div className="chart-bar" style={{height: '30%'}}></div>
              <div className="chart-bar" style={{height: '55%'}}></div>
              <div className="chart-bar" style={{height: '45%'}}></div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <h3>Security Score</h3>
              <span className="metric-trend up">+5%</span>
            </div>
            <div className="metric-value">87%</div>
            <div className="metric-chart">
              <div className="chart-bar" style={{height: '75%'}}></div>
              <div className="chart-bar" style={{height: '85%'}}></div>
              <div className="chart-bar" style={{height: '90%'}}></div>
              <div className="chart-bar" style={{height: '88%'}}></div>
              <div className="chart-bar" style={{height: '87%'}}></div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <h3>Incidents</h3>
              <span className="metric-trend down">-15%</span>
            </div>
            <div className="metric-value">8</div>
            <div className="metric-chart">
              <div className="chart-bar" style={{height: '20%'}}></div>
              <div className="chart-bar" style={{height: '35%'}}></div>
              <div className="chart-bar" style={{height: '15%'}}></div>
              <div className="chart-bar" style={{height: '25%'}}></div>
              <div className="chart-bar" style={{height: '30%'}}></div>
            </div>
          </div>

          {/* Threat Map */}
          <div className="large-card">
            <div className="card-header">
              <h3>Global Threat Map</h3>
              <div className="card-actions">
                <button className="btn-icon">🔄</button>
                <button className="btn-icon">⚙️</button>
              </div>
            </div>
            <div className="threat-map">
              <div className="map-container">
                <div className="threat-point" style={{top: '30%', left: '40%'}}></div>
                <div className="threat-point" style={{top: '60%', left: '20%'}}></div>
                <div className="threat-point" style={{top: '45%', left: '70%'}}></div>
                <div className="threat-point" style={{top: '25%', left: '80%'}}></div>
                <div className="threat-point" style={{top: '70%', left: '60%'}}></div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="large-card">
            <div className="card-header">
              <h3>Recent Security Events</h3>
              <button className="btn-text">View All</button>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon threat">⚠️</div>
                <div className="activity-content">
                  <div className="activity-title">Malware detected in network</div>
                  <div className="activity-time">2 minutes ago</div>
                </div>
                <div className="activity-status critical">Critical</div>
              </div>
              <div className="activity-item">
                <div className="activity-icon warning">🔍</div>
                <div className="activity-content">
                  <div className="activity-title">Suspicious login attempt</div>
                  <div className="activity-time">15 minutes ago</div>
                </div>
                <div className="activity-status warning">Warning</div>
              </div>
              <div className="activity-item">
                <div className="activity-icon info">ℹ️</div>
                <div className="activity-content">
                  <div className="activity-title">System update completed</div>
                  <div className="activity-time">1 hour ago</div>
                </div>
                <div className="activity-status info">Info</div>
              </div>
              <div className="activity-item">
                <div className="activity-icon success">✅</div>
                <div className="activity-content">
                  <div className="activity-title">Backup completed successfully</div>
                  <div className="activity-time">2 hours ago</div>
                </div>
                <div className="activity-status success">Success</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
