import classNames from "classnames";



export default function PlaceCard({ place, delay = 0 }) {
  return (
    <div className={classNames("fade-up", { [`delay-${delay}`]: delay > 0 })} style={{
      background: "var(--card)", 
      border: "1px solid var(--card-border)",
      borderRadius: "14px", 
      padding: "28px",
      display: "grid", 
      gridTemplateColumns: "1fr auto", 
      gap: "20px",
      alignItems: "start",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,100,12,0.12)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px", flexWrap: "wrap" }}>
          <h3 style={{ fontSize: "20px", margin: 0 }}>{place.name}</h3>
          <span className={`tag tag-${place.category.toLowerCase().replace(/ /g, "-")}`}>{place.category}</span>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: "1.7", marginBottom: "16px" }}>
          {place.description}
        </p>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "13px", color: "var(--text-subtle)" }}>
          <span>🕐 {place.timings}</span>
          <span>🎫 {place.entryFee}</span>
          <span>⏱️ {place.duration}</span>
        </div>
        {place.tips && (
          <div style={{
            marginTop: "16px", 
            padding: "12px 16px",
            background: "rgba(232,100,12,0.06)", 
            borderLeft: "3px solid var(--saffron)",
            borderRadius: "0 8px 8px 0", 
            fontSize: "13px", 
            color: "var(--text-muted)"
          }}>
            💡 <strong>Tip:</strong> {place.tips}
          </div>
        )}
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ color: "#f5c842", fontSize: "18px", letterSpacing: "-1px" }}>
          {ratingStars(place.rating)}
        </div>
        <div style={{ color: "var(--gold)", fontWeight: 700, fontSize: "20px" }}>
          {place.rating}
        </div>
      </div>
    </div>
  );
}
