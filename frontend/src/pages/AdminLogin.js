import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";
function AdminLogin() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const checkAdmin = () => {
    if (password === "admin123") {
      navigate("/admin");
    } else {
      alert("Invalid Admin Password");
    }
  };
  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <h1>🔐 Admin Access</h1>
        <p>Authorized Personnel Only</p>
        <input
          type="password"
          placeholder="Enter Admin Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={checkAdmin}>Login as Admin</button>
      </div>
    </div>
  );
}
export default AdminLogin;