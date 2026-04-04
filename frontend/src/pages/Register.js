import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = process.env.REACT_APP_API_URL;

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "donor", phone: "", location: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) return setMsg(data.msg);
      setMsg("Registered successfully! Please login.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMsg("Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "60px auto", padding: "30px", boxShadow: "0 0 10px #ccc", borderRadius: "8px", fontFamily: "Arial" }}>
      <h2 style={{ color: "#2e7d32" }}>Register</h2>
      {msg && <p style={{ color: "green" }}>{msg}</p>}
      {["name", "email", "password", "phone", "location"].map(field => (
        <input key={field} name={field} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          type={field === "password" ? "password" : "text"}
          value={form[field]} onChange={handleChange}
          style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "4px", border: "1px solid #ccc" }} />
      ))}
      <select name="role" value={form.role} onChange={handleChange}
        style={{ width: "100%", padding: "10px", margin: "8px 0", borderRadius: "4px", border: "1px solid #ccc" }}>
        <option value="donor">Donor</option>
        <option value="ngo">NGO</option>
        <option value="volunteer">Volunteer</option>
      </select>
      <button onClick={handleRegister}
        style={{ width: "100%", padding: "12px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "6px", marginTop: "10px", cursor: "pointer" }}>
        Register
      </button>
      <p style={{ textAlign: "center", marginTop: "15px" }}>
        Have account? <span onClick={() => navigate("/login")} style={{ color: "#2e7d32", cursor: "pointer" }}>Login</span>
      </p>
    </div>
  );
}

export default Register;
