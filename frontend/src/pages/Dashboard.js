import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}

      <aside className="sidebar">
        <div>
          <div className="brand-box">
            <div className="brand-icon">🗳</div>

            <div>
              <h2 className="logo">VoteSecure</h2>

              <p className="logo-subtitle">Online Voting System</p>
            </div>
          </div>

          <nav>
            <Link to="/dashboard">Dashboard</Link>

            <Link to="/vote">Vote Now</Link>

            <Link to="/results">Results</Link>

            <Link to="/admin-login">Admin Panel</Link>
          </nav>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}

      <main className="main-content">
        <div className="topbar">
          <h1>Dashboard</h1>
        </div>

        {/* Welcome Banner */}

        <div className="welcome-card">
          <h2>Welcome, {user?.name || "Voter"} 👋</h2>

          <p>
            <center>Manage your voting activities securely and
            participate in elections easily.</center> 
          </p>

          <Link to="/vote" className="vote-btn">
            Cast Vote
          </Link>
        </div>

        {/* Statistics */}

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-dot blue"></span>

            <h3>Total Candidates</h3>

            <h2>05</h2>
          </div>

          <div className="stat-card">
            <span className="stat-dot green"></span>

            <h3>Election Status</h3>

            <h2>Active</h2>
          </div>

          <div className="stat-card">
            <span className="stat-dot purple"></span>

            <h3>Security Level</h3>

            <h2>100%</h2>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
