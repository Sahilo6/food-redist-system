import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 30px", backgroundColor: "#2e7d32" }}>
        <h2 style={{ color: "white", margin: 0 }}>FoodBridge</h2>
        <div>
          <button onClick={() => navigate("/login")} style={{ marginRight: "10px", padding: "8px 18px", backgroundColor: "white", color: "#2e7d32", border: "none", borderRadius: "4px", cursor: "pointer" }}>Login</button>
          <button onClick={() => navigate("/register")} style={{ padding: "8px 18px", backgroundColor: "#1b5e20", color: "white", border: "1px solid white", borderRadius: "4px", cursor: "pointer" }}>Register</button>
        </div>
      </div>
      <div style={{ backgroundColor: "#f1f8e9", padding: "60px 30px", textAlign: "center" }}>
        <h1 style={{ color: "#2e7d32", fontSize: "2rem" }}>Reduce Food Waste. Feed Someone Today.</h1>
        <p style={{ color: "#555", maxWidth: "500px", margin: "16px auto", fontSize: "1rem" }}>FoodBridge connects food donors with NGOs and volunteers to make sure surplus food reaches people who need it.</p>
        <button onClick={() => navigate("/register")} style={{ padding: "12px 28px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "4px", fontSize: "1rem", cursor: "pointer" }}>Get Started</button>
      </div>
      <div style={{ padding: "50px 30px", textAlign: "center" }}>
        <h2 style={{ color: "#2e7d32" }}>How It Works</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "30px", flexWrap: "wrap" }}>
          {[{ icon: "📦", title: "Donor adds food", desc: "List your surplus food with quantity and location." },{ icon: "🏢", title: "NGO requests it", desc: "NGOs browse and request available donations." },{ icon: "🚚", title: "Volunteer delivers", desc: "A volunteer picks it up and delivers to the NGO." }].map((item, i) => (
            <div key={i} style={{ width: "220px", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
              <div style={{ fontSize: "2rem" }}>{item.icon}</div>
              <h3 style={{ color: "#333", margin: "10px 0 6px" }}>{item.title}</h3>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ backgroundColor: "#f9f9f9", padding: "50px 30px", textAlign: "center" }}>
        <h2 style={{ color: "#2e7d32" }}>Who Can Join?</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          {[{ icon: "🍽️", role: "Donor", desc: "Restaurants, homes, events" },{ icon: "🏠", role: "NGO", desc: "Shelters and food banks" },{ icon: "🛵", role: "Volunteer", desc: "Anyone who can deliver" }].map((r, i) => (
            <div key={i} style={{ width: "160px", padding: "20px", backgroundColor: "white", border: "1px solid #ddd", borderRadius: "8px" }}>
              <div style={{ fontSize: "2rem" }}>{r.icon}</div>
              <h4 style={{ margin: "8px 0 4px" }}>{r.role}</h4>
              <p style={{ color: "#888", fontSize: "0.85rem", margin: 0 }}>{r.desc}</p>
            </div>
          ))}
        </div>
        <button onClick={() => navigate("/register")} style={{ marginTop: "30px", padding: "10px 24px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Join Now</button>
      </div>
      <div style={{ backgroundColor: "#2e7d32", color: "white", textAlign: "center", padding: "16px" }}>
        <p style={{ margin: 0, fontSize: "0.85rem" }}>© 2025 FoodBridge | Web Programming Project</p>
      </div>
    </div>
  );
}

export default Landing;
