import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const ratingStars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));


export default function CityDetail() {
  const { id } = useParams();
  const [city, setCity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("places");

  useEffect(() => {
    axios.get(`/api/cities/${id}`).then(r => { setCity(r.data); setLoading(false); });
  }, [id]);

  if (loading) return <div style={{ paddingTop: "120px", textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>;
  if (!city) return <div style={{ paddingTop: "120px", textAlign: "center" }}>City not found.</div>;

  return (
    <div style={{ paddingTop: "64px" }}>
      {/* Hero Banner */}
      <div style={{
        height: "420px", position: "relative", overflow: "hidden",
        background: `linear-gradient(to bottom, rgba(13,12,10,0.2) 0%, rgba(13,12,10,0.95) 100%),
                     url(${city.heroImage}) center/cover no-repeat`
      }}>
        <div className="container" style={{
          position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", width: "100%"
        }}>
          <div style={{ marginBottom: "12px" }}>
            <Link to="/" style={{ color: "var(--text-muted)", fontSize: "14px" }}>Home</Link>
            <span style={{ color: "var(--text-subtle)", margin: "0 8px" }}>›</span>
            <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>{city.name}</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, marginBottom: "8px" }}>{city.name}</h1>
          <p style={{ color: "var(--gold)", fontSize: "16px", fontWeight: 600 }}>{city.tagline}</p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: "48px", paddingBottom: "80px" }}>
        {/* Quick Info Cards */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "48px" }}>
          {[
            { label: "Best Time", value: city.bestTime, icon: "🌤️" },
            { label: "Language", value: city.language, icon: "💬" },
            { label: "Currency", value: city.currency, icon: "💰" },
          ].map(info => (
            <div key={info.label} style={{
              flex: "1", minWidth: "160px",
              background: "var(--card)", border: "1px solid var(--card-border)",
              borderRadius: "10px", padding: "16px 20px",
              display: "flex", alignItems: "center", gap: "12px"
            }}>
              <span style={{ fontSize: "24px" }}>{info.icon}</span>
              <div>
                <div style={{ color: "var(--text-subtle)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{info.label}</div>
                <div style={{ fontWeight: 600, fontSize: "15px" }}>{info.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <p style={{ color: "var(--text-muted)", fontSize: "16px", lineHeight: "1.8", marginBottom: "48px", maxWidth: "760px" }}>
          {city.description}
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "56px" }}>
          <Link to={`/itinerary/${id}`} style={{
            background: "var(--saffron)", color: "#fff",
            padding: "14px 32px", borderRadius: "8px",
            fontWeight: 600, fontSize: "15px",
          }}>📅 View Itinerary</Link>
          <Link to={`/budget?city=${id}`} style={{
            background: "var(--card)", color: "var(--text)",
            padding: "14px 32px", borderRadius: "8px",
            fontWeight: 600, fontSize: "15px",
            border: "1px solid var(--card-border)"
          }}>💰 Estimate Budget</Link>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "32px", background: "var(--card)", borderRadius: "10px", padding: "6px", width: "fit-content" }}>
          {["places", "food", "hotels", "transport"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "10px 24px", borderRadius: "8px", border: "none",
              background: tab === t ? "var(--saffron)" : "transparent",
              color: tab === t ? "#fff" : "var(--text-muted)",
              fontWeight: 600, fontSize: "14px", transition: "all 0.2s",
              textTransform: "capitalize"
            }}>{t}</button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === "places" && (
          <div style={{ display: "grid", gap: "20px" }}>
            {city.places.map(place => (
              <div key={place.id} style={{
                background: "var(--card)", border: "1px solid var(--card-border)",
                borderRadius: "14px", padding: "28px",
                display: "grid", gridTemplateColumns: "1fr auto", gap: "20px",
                alignItems: "start"
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px", flexWrap: "wrap" }}>
                    <h3 style={{ fontSize: "20px" }}>{place.name}</h3>
                    <span className={`tag tag-${place.category.toLowerCase().replace(" ", "-")}`}>{place.category}</span>
                  </div>
                  <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: "1.7", marginBottom: "16px" }}>{place.description}</p>
                  <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "13px", color: "var(--text-subtle)" }}>
                    <span>🕐 {place.timings}</span>
                    <span>🎫 {place.entryFee}</span>
                    <span>⏱️ {place.duration}</span>
                  </div>
                  {place.tips && (
                    <div style={{
                      marginTop: "16px", padding: "12px 16px",
                      background: "rgba(232,100,12,0.06)", borderLeft: "3px solid var(--saffron)",
                      borderRadius: "0 8px 8px 0", fontSize: "13px", color: "var(--text-muted)"
                    }}>
                      💡 <strong>Tip:</strong> {place.tips}
                    </div>
                  )}
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "#f5c842", fontSize: "18px", letterSpacing: "-1px" }}>{ratingStars(place.rating)}</div>
                  <div style={{ color: "var(--gold)", fontWeight: 700, fontSize: "20px" }}>{place.rating}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "food" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            {city.food.map(f => (
              <div key={f.name} style={{
                background: "var(--card)", border: "1px solid var(--card-border)",
                borderRadius: "14px", padding: "24px"
              }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>🍽️</div>
                <h3 style={{ fontSize: "18px", marginBottom: "6px" }}>{f.name}</h3>
                <span className="tag tag-food" style={{ marginBottom: "12px", display: "inline-block" }}>{f.type}</span>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: "1.7", marginTop: "8px" }}>{f.description}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "hotels" && (
          <div style={{ display: "grid", gap: "20px" }}>
            {Object.entries(city.hotels).map(([tier, list]) => (
              <div key={tier} style={{
                background: "var(--card)", border: "1px solid var(--card-border)",
                borderRadius: "14px", padding: "24px"
              }}>
                <h3 style={{ fontSize: "18px", marginBottom: "16px", textTransform: "capitalize" }}>
                  {tier === "budget" ? "🏕️" : tier === "standard" ? "🏨" : "✨"} {tier} Hotels
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {list.map(h => (
                    <div key={h} style={{
                      padding: "12px 16px", background: "rgba(255,255,255,0.03)",
                      borderRadius: "8px", fontSize: "14px", color: "var(--text-muted)"
                    }}>{h}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "transport" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px" }}>
            {city.transport.map(t => (
              <div key={t} style={{
                background: "var(--card)", border: "1px solid var(--card-border)",
                borderRadius: "12px", padding: "20px", textAlign: "center"
              }}>
                <div style={{ fontSize: "28px", marginBottom: "10px" }}>🚗</div>
                <div style={{ fontWeight: 600, fontSize: "15px" }}>{t}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}