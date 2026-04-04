import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = process.env.REACT_APP_API_URL;

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) return setError(data.msg);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "donor") navigate("/donor");
      else if (data.user.role === "ngo") navigate("/ngo");
      else if (data.user.role === "volunteer") navigate("/volunteer");
      else if (data.user.role === "admin") navigate("/admin");
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "80px auto", padding: "30px", boxShadow: "0 0 10px #ccc", borderRadius: "8px", fontFamily: "Arial" }}>
      <h2 style={{ color: "#2e7d32" }}>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "4px", border: "1px solid #ccc" }} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "4px", border: "1px solid #ccc" }} />
      <button onClick={handleLogin}
        style={{ width: "100%", padding: "12px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "6px", marginTop: "10px", cursor: "pointer" }}>
        Login
      </button>
      <p style={{ textAlign: "center", marginTop: "15px" }}>
        No account? <span onClick={() => navigate("/register")} style={{ color: "#2e7d32", cursor: "pointer" }}>Register</span>
      </p>
    </div>
  );
}

export default Login;
