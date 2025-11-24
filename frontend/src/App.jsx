import { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess, logout } from "./store/authSlice";

const API = "http://localhost:5000/api";

export default function App() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const [registerForm, setRegisterForm] = useState({ username: "", password: "" });
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post(`${API}/auth/register`, registerForm);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Register failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post(`${API}/auth/login`, loginForm);
      dispatch(loginSuccess(res.data));
      setMessage("Login successful!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  const getProtectedData = async () => {
    setMessage("");
    try {
      const res = await axios.get(`${API}/protected`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Access denied. Invalid or missing token.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>React Redux + JWT Lab Demo</h1>
        <p style={styles.subtitle}>
          Simple full-stack authentication showing Redux state + JWT protection
        </p>

        {!auth.isLoggedIn ? (
          <div style={styles.grid}>
            {/* Register */}
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Create Account</h2>
              <form onSubmit={handleRegister} style={styles.form}>
                <label style={styles.label}>Username</label>
                <input
                  style={styles.input}
                  placeholder="e.g. zzaki13"
                  value={registerForm.username}
                  onChange={(e) =>
                    setRegisterForm({ ...registerForm, username: e.target.value })
                  }
                />
                <label style={styles.label}>Password</label>
                <input
                  style={styles.input}
                  type="password"
                  placeholder="••••••••"
                  value={registerForm.password}
                  onChange={(e) =>
                    setRegisterForm({ ...registerForm, password: e.target.value })
                  }
                />
                <button style={{ ...styles.button, ...styles.primaryBtn }} type="submit">
                  Register
                </button>
              </form>
            </section>

            {/* Login */}
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Welcome Back</h2>
              <form onSubmit={handleLogin} style={styles.form}>
                <label style={styles.label}>Username</label>
                <input
                  style={styles.input}
                  placeholder="same username"
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, username: e.target.value })
                  }
                />
                <label style={styles.label}>Password</label>
                <input
                  style={styles.input}
                  type="password"
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                />
                <button style={{ ...styles.button, ...styles.darkBtn }} type="submit">
                  Login
                </button>
              </form>
            </section>
          </div>
        ) : (
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Dashboard (Protected)</h2>

            <div style={styles.userRow}>
              <div style={styles.avatar}>
                {auth.user.username[0].toUpperCase()}
              </div>
              <div>
                <p style={styles.smallMuted}>Logged in as</p>
                <p style={styles.userName}>{auth.user.username}</p>
              </div>
            </div>

            <div style={styles.btnRow}>
              <button
                onClick={getProtectedData}
                style={{ ...styles.button, ...styles.primaryBtn }}
              >
                Call Protected API
              </button>
              <button
                onClick={() => dispatch(logout())}
                style={{ ...styles.button, ...styles.outlineBtn }}
              >
                Logout
              </button>
            </div>
          </section>
        )}

        {!!message && (
          <div style={styles.messageBox}>
            {message}
          </div>
        )}

        <footer style={styles.footer}>
          COMP3123 Lab — Redux Store + JWT Authentication Demo
        </footer>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background:
      "radial-gradient(1200px circle at 10% 10%, #e8f0ff 0%, transparent 35%), radial-gradient(900px circle at 90% 20%, #ffe9f3 0%, transparent 40%), #0f1221",
    padding: "32px",
  },
  card: {
    width: "100%",
    maxWidth: "920px",
    background: "rgba(255,255,255,0.95)",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
  },
  title: {
    fontSize: "32px",
    margin: 0,
    letterSpacing: "0.3px",
  },
  subtitle: {
    marginTop: "6px",
    marginBottom: "22px",
    color: "#555",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
  },
  section: {
    background: "#fff",
    borderRadius: "14px",
    padding: "18px",
    border: "1px solid #eee",
  },
  sectionTitle: {
    fontSize: "20px",
    margin: "0 0 12px 0",
  },
  form: {
    display: "grid",
    gap: "8px",
  },
  label: {
    fontSize: "13px",
    color: "#333",
    marginTop: "6px",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #cfd7e3",
    outline: "none",
    fontSize: "14px",
  },
  button: {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "8px",
  },
  primaryBtn: {
    background: "#4f7cff",
    color: "white",
  },
  darkBtn: {
    background: "#111827",
    color: "white",
  },
  outlineBtn: {
    background: "transparent",
    border: "1px solid #111827",
    color: "#111827",
  },
  btnRow: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  messageBox: {
    marginTop: "16px",
    padding: "12px",
    borderRadius: "10px",
    background: "#f3f6ff",
    border: "1px solid #dce4ff",
    color: "#1f2b6b",
    fontWeight: 500,
  },
  userRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "12px",
    marginTop: "6px",
  },
  avatar: {
    width: "46px",
    height: "46px",
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    background: "#4f7cff",
    color: "white",
    fontWeight: 700,
    fontSize: "18px",
  },
  smallMuted: {
    fontSize: "12px",
    color: "#666",
    margin: 0,
  },
  userName: {
    fontSize: "16px",
    fontWeight: 700,
    margin: 0,
  },
  footer: {
    marginTop: "20px",
    fontSize: "12px",
    color: "#777",
    textAlign: "center",
  },
};
