import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 30px", backgroundColor: "#2e7d32", color: "white" }}>
      <h3 style={{ margin: 0, cursor: "pointer" }} onClick={() => navigate("/")}>🍱 FoodBridge</h3>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <span style={{ fontSize: "0.9rem" }}>👤 {user?.name} ({user?.role})</span>
        <button onClick={logout} style={{ padding: "6px 14px", backgroundColor: "#c62828", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
