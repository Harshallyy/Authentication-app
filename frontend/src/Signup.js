import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const isPhoneValid = phone.length === 10;

  const isDisabled =
    !fullName || !isPhoneValid || !gender || !password;

  const handleSignup = async () => {
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          gender,
          password,
          confirmPassword: password
        })
      });
      //console.log('aa');//

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Signup failed");
        return;
      }

      navigate("/login");
    } catch {
      setMessage("Server error");
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Create your account</h2>

        <input
          placeholder="Full Name"
          style={inputStyle}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          placeholder="Phone Number"
          style={{
            ...inputStyle,
            borderColor:
              phone && !isPhoneValid ? "#ef4444" : "rgba(255,255,255,0.25)"
          }}
          value={phone}
          maxLength={10}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
        />

        <p style={genderTitle}>Gender</p>

        <div style={genderWrap}>
          {["male", "female", "other"].map((g) => (
            <label key={g} style={genderLabel}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={gender === g}
                onChange={(e) => setGender(e.target.value)}
              />
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </label>
          ))}
        </div>

        <div style={passwordWrap}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            style={inputStyleNoMargin}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            style={toggleStyle}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button
          onClick={handleSignup}
          disabled={isDisabled}
          style={{
            ...buttonStyle,
            opacity: isDisabled ? 0.5 : 1,
            cursor: isDisabled ? "not-allowed" : "pointer"
          }}
        >
          Create Account
        </button>

        {message && <p style={messageStyle}>{message}</p>}

        <p style={textStyle}>
          Already have an account?{" "}
          <span style={linkStyle} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

/* ===== GLASS STYLES ===== */

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #0f172a, #020617)",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
};

const cardStyle = {
  width: "380px",
  padding: "34px",
  borderRadius: "20px",
  background: "rgba(255, 255, 255, 0.12)",
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  border: "1px solid rgba(255,255,255,0.25)",
  boxShadow: "0 25px 60px rgba(0,0,0,0.6)"
};

const headingStyle = {
  textAlign: "center",
  marginBottom: "26px",
  fontWeight: "600",
  letterSpacing: "0.6px",
  color: "#f8fafc"
};

const inputStyle = {
  width: "100%",
  padding: "13px",
  marginBottom: "14px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.25)",
  outline: "none",
  fontSize: "14px",
  background: "rgba(255,255,255,0.15)",
  color: "#f8fafc"
};

const inputStyleNoMargin = {
  ...inputStyle,
  marginBottom: "0"
};

const genderTitle = {
  marginBottom: "6px",
  fontSize: "14px",
  fontWeight: "500",
  color: "#e5e7eb"
};

const genderWrap = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "14px",
  fontSize: "14px",
  color: "#e5e7eb"
};

const genderLabel = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  cursor: "pointer"
};

const passwordWrap = {
  position: "relative",
  marginBottom: "14px"
};

const toggleStyle = {
  position: "absolute",
  right: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  fontSize: "13px",
  color: "#93c5fd",
  cursor: "pointer",
  userSelect: "none"
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  marginTop: "8px",
  borderRadius: "14px",
  border: "none",
  background: "linear-gradient(135deg, #6366f1, #3b82f6)",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: "500"
};

const messageStyle = {
  textAlign: "center",
  marginTop: "14px",
  fontSize: "14px",
  color: "#e5e7eb"
};

const textStyle = {
  textAlign: "center",
  marginTop: "20px",
  fontSize: "14px",
  color: "#cbd5f5"
};

const linkStyle = {
  color: "#93c5fd",
  cursor: "pointer",
  fontWeight: "500"
};

export default Signup;
