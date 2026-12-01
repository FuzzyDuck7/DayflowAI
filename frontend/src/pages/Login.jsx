
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Login() {
  const { user, loading: authLoading, login, signup } = useAuth();
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      navigate("/", { replace: true });
    }
  }, [authLoading, navigate, user]);

  if (authLoading) {
    return (
      <div className="auth-loading">
        Loading DAYFLOW AI...
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const result = isSignup
        ? await signup(email, password, name)
        : await login(email, password);

      if (result.error) throw result.error;

      if (isSignup && !result.data.session) {
        setMessage("Account created! Please verify your email before logging in.");
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#101827",
      color: "white",
      padding: 20
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 400,
          padding: 32,
          borderRadius: 16,
          background: "#1e293b",
          display: "grid",
          gap: 16
        }}
      >
        <h1>DAYFLOW AI</h1>
        <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>
        <p>Your life, organized. Your mind, at peace.</p>

        {isSignup && (
          <input
            placeholder="Full name"
            value={name}
            onChange={e => setName(e.target.value)}
            autoComplete="name"
            required
            style={inputStyle}
          />
        )}

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          autoComplete="email"
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password (minimum 8 characters)"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete={isSignup ? "new-password" : "current-password"}
          minLength={8}
          required
          style={inputStyle}
        />

        {error && <p style={{ color: "#f87171" }}>{error}</p>}
        {message && <p style={{ color: "#4ade80" }}>{message}</p>}

        <button
          disabled={loading}
          type="submit"
          style={{
            padding: 14,
            background: "#6366f1",
            color: "white",
            border: 0,
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          {loading
            ? "Please wait..."
            : isSignup
              ? "Create Account"
              : "Login"}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsSignup(!isSignup);
            setError("");
            setMessage("");
          }}
          style={{
            background: "transparent",
            color: "white",
            border: 0,
            cursor: "pointer"
          }}
        >
          {isSignup
            ? "Already have an account? Login"
            : "New here? Create an account"}
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  padding: 13,
  borderRadius: 8,
  border: "1px solid #475569",
  background: "#0f172a",
  color: "white",
  width: "100%",
  boxSizing: "border-box"
};
