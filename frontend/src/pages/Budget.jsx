import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";

const travelTypes = [
  { value: "budget", label: "Budget", icon: "🏕️", desc: "Hostels, street food, shared transport" },
  { value: "standard", label: "Standard", icon: "🏨", desc: "Mid-range hotels, restaurants, taxi" },
  { value: "luxury", label: "Luxury", icon: "✨", desc: "5-star hotels, fine dining, private car" },
];

export default function Budget() {
  const [params] = useSearchParams();
  const [city, setCity] = useState(params.get("city") || "mathura");
  const [days, setDays] = useState(parseInt(params.get("days")) || 2);
  const [people, setPeople] = useState(2);
  const [type, setType] = useState("standard");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const estimate = () => {
    setLoading(true);
    axios.get(`/api/budget/${city}?days=${days}&type=${type}&people=${people}`)
      .then(r => { setResult(r.data); setLoading(false); });
  };

  const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

  const breakdownLabels = {
    accommodation: { icon: "🏨", label: "Accommodation" },
    food: { icon: "🍽️", label: "Food & Dining" },
    transport: { icon: "🚗", label: "Transport" },
    sightseeing: { icon: "🎫", label: "Sightseeing & Entry" },
    miscellaneous: { icon: "🛍️", label: "Shopping & Misc" },
  };

  return (
    <div style={{ paddingTop: "64px" }}>
      <div className="container" style={{ paddingTop: "56px", paddingBottom: "80px", maxWidth: "900px" }}>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, marginBottom: "12px" }}>
          Budget <span style={{ color: "var(--saffron)" }}>Estimator</span>
        </h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "48px", fontSize: "16px" }}>
          Get a realistic cost breakdown for your trip before you pack your bags.
        </p>

        {/* Form */}
        <div style={{
          background: "var(--card)", border: "1px solid var(--card-border)",
          borderRadius: "16px", padding: "36px", marginBottom: "40px"
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "28px", marginBottom: "32px" }}>
            {/* City */}
            <div>
              <label style={{ display: "block", color: "var(--text-muted)", fontSize: "13px", fontWeight: 600, marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.5px" }}>City</label>
              <select value={city} onChange={e => setCity(e.target.value)} style={{
                width: "100%", background: "var(--deep)", border: "1px solid var(--card-border)",
                color: "var(--text)", padding: "12px 16px", borderRadius: "8px",
                fontSize: "15px", outline: "none"
              }}>
                <option value="mathura">Mathura</option>
                <option value="agra">Agra</option>
                <option value="delhi">Delhi</option>
              </select>
            </div>

            {/* Days */}
            <div>
              <label style={{ display: "block", color: "var(--text-muted)", fontSize: "13px", fontWeight: 600, marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Days</label>
              <div style={{ display: "flex", gap: "8px" }}>
                {[1, 2, 3].map(d => (
                  <button key={d} onClick={() => setDays(d)} style={{
                    flex: 1, padding: "12px", borderRadius: "8px",
                    border: days === d ? "none" : "1px solid var(--card-border)",
                    background: days === d ? "var(--saffron)" : "var(--deep)",
                    color: days === d ? "#fff" : "var(--text-muted)",
                    fontWeight: 700, fontSize: "16px"
                  }}>{d}</button>
                ))}
              </div>
            </div>

            {/* People */}
            <div>
              <label style={{ display: "block", color: "var(--text-muted)", fontSize: "13px", fontWeight: 600, marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.5px" }}>People</label>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button onClick={() => setPeople(p => Math.max(1, p - 1))} style={{
                  width: "40px", height: "40px", borderRadius: "8px",
                  background: "var(--deep)", border: "1px solid var(--card-border)",
                  color: "var(--text)", fontSize: "20px", fontWeight: 700
                }}>−</button>
                <span style={{ fontSize: "22px", fontWeight: 700, minWidth: "30px", textAlign: "center" }}>{people}</span>
                <button onClick={() => setPeople(p => p + 1)} style={{
                  width: "40px", height: "40px", borderRadius: "8px",
                  background: "var(--deep)", border: "1px solid var(--card-border)",
                  color: "var(--text)", fontSize: "20px", fontWeight: 700
                }}>+</button>
              </div>
            </div>
          </div>

          {/* Travel Type */}
          <div style={{ marginBottom: "32px" }}>
            <label style={{ display: "block", color: "var(--text-muted)", fontSize: "13px", fontWeight: 600, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Travel Style</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
              {travelTypes.map(t => (
                <button key={t.value} onClick={() => setType(t.value)} style={{
                  padding: "16px", borderRadius: "10px", textAlign: "left",
                  border: type === t.value ? "2px solid var(--saffron)" : "1px solid var(--card-border)",
                  background: type === t.value ? "rgba(232,100,12,0.08)" : "var(--deep)",
                  cursor: "pointer", transition: "all 0.2s"
                }}>
                  <div style={{ fontSize: "24px", marginBottom: "6px" }}>{t.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px", color: type === t.value ? "var(--saffron)" : "var(--text)" }}>{t.label}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-subtle)" }}>{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button onClick={estimate} style={{
            width: "100%", padding: "16px", background: "var(--saffron)",
            color: "#fff", border: "none", borderRadius: "10px",
            fontSize: "17px", fontWeight: 700, letterSpacing: "0.3px"
          }}>
            {loading ? "Calculating..." : "Calculate Budget →"}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="fade-up">
            {/* Total */}
            <div style={{
              background: "linear-gradient(135deg, var(--saffron), var(--gold))",
              borderRadius: "16px", padding: "36px", textAlign: "center", marginBottom: "24px"
            }}>
              <div style={{ fontSize: "14px", fontWeight: 600, opacity: 0.8, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>
                Total Estimated Budget
              </div>
              <div style={{ fontSize: "clamp(40px, 8vw, 72px)", fontWeight: 900, fontFamily: "Playfair Display, serif", marginBottom: "8px" }}>
                {fmt(result.total)}
              </div>
              <div style={{ opacity: 0.85, fontSize: "15px" }}>
                for {result.people} {result.people === 1 ? "person" : "people"} · {result.days} {result.days === 1 ? "day" : "days"} · {result.travelType} travel
              </div>
            </div>

            {/* Per day */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
              {[
                { label: "Per person / day", value: fmt(result.perDayPerPerson) },
                { label: "Per person total", value: fmt(result.perDayPerPerson * result.days) },
              ].map(s => (
                <div key={s.label} style={{
                  background: "var(--card)", border: "1px solid var(--card-border)",
                  borderRadius: "12px", padding: "20px", textAlign: "center"
                }}>
                  <div style={{ color: "var(--text-subtle)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>{s.label}</div>
                  <div style={{ fontFamily: "Playfair Display, serif", fontSize: "28px", fontWeight: 700, color: "var(--gold)" }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Breakdown */}
            <div style={{ background: "var(--card)", border: "1px solid var(--card-border)", borderRadius: "16px", padding: "28px" }}>
              <h3 style={{ fontSize: "20px", marginBottom: "24px" }}>Cost Breakdown</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {Object.entries(result.breakdown).map(([key, val]) => {
                  const info = breakdownLabels[key] || { icon: "💸", label: key };
                  const pct = Math.round((val / result.total) * 100);
                  return (
                    <div key={key}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                        <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>{info.icon} {info.label}</span>
                        <span style={{ fontWeight: 600, color: "var(--gold)" }}>{fmt(val)} <span style={{ color: "var(--text-subtle)", fontSize: "12px" }}>({pct}%)</span></span>
                      </div>
                      <div style={{ height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "3px", overflow: "hidden" }}>
                        <div style={{
                          height: "100%", width: `${pct}%`,
                          background: "linear-gradient(to right, var(--saffron), var(--gold))",
                          borderRadius: "3px", transition: "width 0.6s ease"
                        }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{
                marginTop: "24px", padding: "14px 16px",
                background: "rgba(232,100,12,0.06)", borderLeft: "3px solid var(--saffron)",
                borderRadius: "0 8px 8px 0", fontSize: "13px", color: "var(--text-muted)"
              }}>
                💡 <strong>Note:</strong> These are approximate estimates. Actual costs may vary based on season, choices, and availability. Always keep a 15% buffer for unexpected expenses.
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "32px" }}>
              <Link to={`/itinerary/${city}`} style={{
                background: "transparent", color: "var(--saffron)",
                border: "1px solid var(--saffron)", padding: "12px 28px",
                borderRadius: "8px", fontWeight: 600, display: "inline-block"
              }}>📅 View Detailed Itinerary →</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}