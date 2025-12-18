import { useState } from "react";

const API_BASE = "http://localhost:8080/api/auth";

function AuthPage({ onLoginSuccess }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const url = mode === "signup" ? `${API_BASE}/signup` : `${API_BASE}/login`;
      const body = mode === "signup"
        ? { name, email, password }
        : { email, password };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const text = await res.text();

        if (res.status === 401) {
          setMessage("❌ Invalid password or username");
        } else if (res.status === 404) {
          setMessage("❌ User not found");
        } else if (res.status === 400) {
          setMessage("❌ Invalid email format");
        } else {
          setMessage(`❌ Error: ${text || `Status ${res.status}`}`);
        }

        setLoading(false);
        return;
      }

      const data = await res.json();
      setMessage(
        mode === "signup"
          ? `✅ Signup success: ${data.email}`
          : `✅ Login success: ${data.email}`
      );
      setPassword("");

      if (mode === "login" && onLoginSuccess) {
        setTimeout(() => onLoginSuccess(), 500);
      }
    } catch (err) {
      setMessage(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {mode === "login" ? "Login" : "Sign Up"}
        </h2>

        <div style={styles.toggle}>
          <button
            style={{
              ...styles.toggleButton,
              ...(mode === "login" ? styles.toggleActive : {}),
            }}
            onClick={() => {
              setMode("login");
              resetForm();
              setMessage("");
            }}
          >
            Login
          </button>
          <button
            style={{
              ...styles.toggleButton,
              ...(mode === "signup" ? styles.toggleActive : {}),
            }}
            onClick={() => {
              setMode("signup");
              resetForm();
              setMessage("");
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {mode === "signup" && (
            <div style={styles.field}>
              <label style={styles.label}>Name</label>
              <input
                style={styles.input}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              style={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button style={styles.submit} type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Login"
              : "Create Account"}
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    padding: "16px",
    boxSizing: "border-box",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    background: "#ffffff",
    padding: "40px 32px",
    borderRadius: 16,
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    margin: "0 auto",
  },
  title: {
    textAlign: "center",
    marginBottom: 24,
    fontSize: "clamp(22px, 5vw, 28px)",
    fontWeight: 700,
    color: "#1f2937",
  },
  toggle: {
    display: "flex",
    gap: 10,
    marginBottom: 24,
  },
  toggleButton: {
    flex: 1,
    padding: "12px 0",
    borderRadius: 8,
    border: "2px solid #e5e7eb",
    background: "#f9fafb",
    cursor: "pointer",
    fontSize: "clamp(12px, 3vw, 14px)",
    fontWeight: 600,
    color: "#6b7280",
    transition: "all 0.3s ease",
  },
  toggleActive: {
    background: "#2563eb",
    color: "#ffffff",
    borderColor: "#2563eb",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: "clamp(12px, 2vw, 13px)",
    fontWeight: 600,
    color: "#374151",
  },
  input: {
    padding: "12px 14px",
    borderRadius: 8,
    border: "2px solid #e5e7eb",
    fontSize: "clamp(13px, 3vw, 14px)",
    color: "#1f2937",
    transition: "all 0.3s ease",
  },
  submit: {
    marginTop: 8,
    padding: "12px 0",
    borderRadius: 8,
    border: "none",
    background: "#16a34a",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
    fontSize: "clamp(13px, 3vw, 14px)",
    transition: "all 0.3s ease",
  },
  message: {
    marginTop: 14,
    fontSize: "clamp(12px, 2vw, 13px)",
    fontWeight: 600,
    padding: 12,
    borderRadius: 8,
    textAlign: "center",
    color: "#991b1b",
    background: "#fee2e2",
    border: "1px solid #fca5a5",
  },
};

export default AuthPage;
