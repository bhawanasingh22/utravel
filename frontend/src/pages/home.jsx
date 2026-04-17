import { useEffect, useState } from "react";
import axios from "axios";
import CityCard from "../components/CityCard";

export default function Home() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/cities").then(r => { setCities(r.data); setLoading(false); });
  }, []);

  return (
    <div style={{ paddingTop: "64px" }}>
      {/* Hero */}
      <section style={{
        minHeight: "90vh", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", textAlign: "center",
        padding: "80px 24px",
        background: `radial-gradient(ellipse at 50% 30%, rgba(232,100,12,0.12) 0%, transparent 70%),
                     radial-gradient(ellipse at 80% 80%, rgba(201,150,42,0.08) 0%, transparent 60%)`,
        position: "relative", overflow: "hidden"
      }}>
        {/* Decorative circles */}
        <div style={{
          position: "absolute", top: "15%", left: "8%", width: "300px", height: "300px",
          borderRadius: "50%", border: "1px solid rgba(201,150,42,0.08)", pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute", bottom: "10%", right: "6%", width: "200px", height: "200px",
          borderRadius: "50%", border: "1px solid rgba(232,100,12,0.08)", pointerEvents: "none"
        }} />

        <div className="fade-up">
          <div style={{
            display: "inline-block", padding: "6px 20px",
            border: "1px solid rgba(201,150,42,0.4)",
            borderRadius: "30px", fontSize: "13px", color: "var(--gold)",
            marginBottom: "28px", letterSpacing: "1px", fontWeight: 600
          }}>✦ SMART CITY TOUR PLANNER</div>

          <h1 style={{ fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 900, lineHeight: "1.05", marginBottom: "24px" }}>
            Discover<br />
            <span style={{ color: "var(--saffron)" }}>Incredible</span> India
          </h1>

          <p style={{ fontSize: "18px", color: "var(--text-muted)", maxWidth: "560px", margin: "0 auto 48px", lineHeight: "1.8" }}>
            From the divine ghats of Mathura to the majestic Taj of Agra to the bustling lanes of Delhi — plan your perfect Indian journey.
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#cities" style={{
              background: "var(--saffron)", color: "#fff",
              padding: "14px 36px", borderRadius: "8px",
              fontWeight: 600, fontSize: "16px",
              transition: "background 0.2s",
              border: "none", display: "inline-block"
            }}>Explore Cities</a>
            <a href="/budget" style={{
              background: "transparent", color: "var(--text)",
              padding: "14px 36px", borderRadius: "8px",
              fontWeight: 600, fontSize: "16px",
              border: "1px solid rgba(201,150,42,0.4)",
              display: "inline-block"
            }}>Plan Budget</a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="fade-up delay-3" style={{
          position: "absolute", bottom: "40px",
          display: "flex", gap: "48px", flexWrap: "wrap", justifyContent: "center"
        }}>
          {[["3", "Cities"], ["15+", "Places"], ["Free", "No Login"], ["AI", "Itinerary"]].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Playfair Display, serif", fontSize: "28px", fontWeight: 700, color: "var(--saffron)" }}>{val}</div>
              <div style={{ fontSize: "12px", color: "var(--text-subtle)", letterSpacing: "1px", textTransform: "uppercase" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Cities Grid */}
      <section id="cities" className="section container">
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", marginBottom: "16px" }}>Choose Your Destination</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "16px" }}>
            Three legendary cities. Infinite stories. One perfect journey.
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "80px" }}>Loading cities...</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            {cities.map((city, i) => <CityCard key={city.id} city={city} delay={i + 1} />)}
          </div>
        )}
      </section>

      {/* Features section */}
      <section className="section" style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(201,150,42,0.08)", borderBottom: "1px solid rgba(201,150,42,0.08)" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", fontSize: "clamp(28px, 4vw, 44px)", marginBottom: "56px" }}>
            Everything You Need to <span style={{ color: "var(--saffron)" }}>Plan Better</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "32px" }}>
            {[
              { icon: "📅", title: "Day-wise Itinerary", desc: "Auto-generated detailed plans for 1, 2, or 3 day trips with timings and insider tips." },
              { icon: "💰", title: "Budget Estimator", desc: "Get a realistic cost breakdown for budget, standard, or luxury travel styles." },
              { icon: "🍽️", title: "Food Guide", desc: "Discover must-try local dishes, street food, and the best places to eat." },
              { icon: "🏛️", title: "Tourist Places", desc: "Curated list of top attractions with timings, entry fees, and travel tips." },
            ].map(f => (
              <div key={f.title} style={{
                background: "var(--card)", border: "1px solid var(--card-border)",
                borderRadius: "12px", padding: "28px", textAlign: "center"
              }}>
                <div style={{ fontSize: "36px", marginBottom: "16px" }}>{f.icon}</div>
                <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>{f.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: "1.7" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}