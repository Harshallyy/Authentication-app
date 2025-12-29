import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Dashboard</h2>
        <p style={textStyle}>You are logged in.</p>
        <button style={buttonStyle} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #0f172a, #020617)",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
};

const cardStyle = {
  width: "360px",
  padding: "34px",
  borderRadius: "20px",
  background: "rgba(255, 255, 255, 0.12)",
  backdropFilter: "blur(22px)",
  border: "1px solid rgba(255,255,255,0.25)",
  boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
  textAlign: "center"
};

const headingStyle = {
  marginBottom: "12px",
  color: "#f8fafc"
};

const textStyle = {
  marginBottom: "20px",
  color: "#cbd5f5"
};

const buttonStyle = {
  padding: "12px 24px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #ef4444, #dc2626)",
  color: "#fff",
  cursor: "pointer"
};

export default Dashboard;
