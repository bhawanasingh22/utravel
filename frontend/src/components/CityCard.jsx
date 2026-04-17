import { Link } from "react-router-dom";

const cityEmoji = { mathura: "🪔", agra: "🕌", delhi: "🏛️" };
const cityColors = {
  mathura: "linear-gradient(135deg, #e8640c, #c9962a)",
  agra: "linear-gradient(135deg, #c9962a, #8b6914)",
  delhi: "linear-gradient(135deg, #4a90d9, #1a5fa0)",
};

export default function CityCard({ city, delay = 0 }) {
  return (
    <Link to={`/city/${city.id}`} className={`fade-up delay-${delay}`} style={{
      display: "block",
      background: "var(--card)",
      border: "1px solid var(--card-border)",
      borderRadius: "16px",
      overflow: "hidden",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-6px)";
      e.currentTarget.style.boxShadow = "0 20px 60px rgba(232,100,12,0.15)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    }}>
      {/* Color Banner */}
      <div style={{
        height: "8px",
        background: cityColors[city.id] || cityColors.mathura,
      }} />

      <div style={{ padding: "28px" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>{cityEmoji[city.id] || "🗺️"}</div>
        <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "6px" }}>{city.name}</h3>
        <p style={{ color: "var(--gold)", fontSize: "13px", fontWeight: 600, marginBottom: "14px", letterSpacing: "0.5px" }}>
          {city.tagline}
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: "1.7", marginBottom: "20px" }}>
          {city.description.substring(0, 140)}...
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "var(--text-subtle)", fontSize: "13px" }}>
            🌤️ Best: {city.bestTime}
          </span>
          <span style={{
            background: "var(--saffron-glow)",
            color: "var(--saffron-light)",
            border: "1px solid rgba(232,100,12,0.3)",
            padding: "6px 16px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: 600,
          }}>
            Explore →
          </span>
        </div>
      </div>
    </Link>
  );
}