import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const typeIcons = {
  temple: "🛕", ghat: "🌊", food: "🍽️", museum: "🏛️",
  heritage: "🏰", monument: "🗿", garden: "🌿", shopping: "🛍️",
  leisure: "😌", experience: "✨", memorial: "🕊️", transit: "🚗",
  market: "🛒", nature: "🌳", religious: "🙏"
};

export default function Itinerary() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [cityInfo, setCityInfo] = useState(null);
  const [days, setDays] = useState(2);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState(0);

  const fetchItinerary = (d) => {
    setLoading(true);
    Promise.all([
      axios.get(`/api/itinerary/${id}/${d}`),
      axios.get(`/api/cities/${id}`)
    ]).then(([itin, city]) => {
      setData(itin.data);
      setCityInfo(city.data);
      setLoading(false);
      setActiveDay(0);
    });
  };

  useEffect(() => { fetchItinerary(days); }, [id, days]);

  if (loading) return <div style={{ paddingTop: "120px", textAlign: "center", color: "var(--text-muted)" }}>Building your itinerary...</div>;

  const currentDay = data?.days?.[activeDay];

  return (
    <div style={{ paddingTop: "64px" }}>
      <div className="container" style={{ paddingTop: "48px", paddingBottom: "80px" }}>
        {/* Header */}
        <div style={{ marginBottom: "12px" }}>
          <Link to={`/city/${id}`} style={{ color: "var(--text-muted)", fontSize: "14px" }}>← Back to {cityInfo?.name}</Link>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "24px", marginBottom: "48px" }}>
          <div>
            <h1 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 900, marginBottom: "8px" }}>
              {cityInfo?.name} <span style={{ color: "var(--saffron)" }}>Itinerary</span>
            </h1>
            <p style={{ color: "var(--text-muted)" }}>Your personalized day-wise travel plan</p>
          </div>

          {/* Days Selector */}
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>Duration:</span>
            {[1, 2, 3].map(d => (
              <button key={d} onClick={() => setDays(d)} style={{
                width: "44px", height: "44px", borderRadius: "8px",
                border: days === d ? "none" : "1px solid var(--card-border)",
                background: days === d ? "var(--saffron)" : "var(--card)",
                color: days === d ? "#fff" : "var(--text-muted)",
                fontWeight: 700, fontSize: "16px"
              }}>{d}</button>
            ))}
            <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>days</span>
          </div>
        </div>

        {/* Day Tabs */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "40px", flexWrap: "wrap" }}>
          {data.days.map((day, i) => (
            <button key={i} onClick={() => setActiveDay(i)} style={{
              padding: "12px 28px", borderRadius: "10px",
              border: activeDay === i ? "none" : "1px solid var(--card-border)",
              background: activeDay === i ? "var(--saffron)" : "var(--card)",
              color: activeDay === i ? "#fff" : "var(--text-muted)",
              fontWeight: 600, fontSize: "14px",
              transition: "all 0.2s"
            }}>
              Day {day.day} — {day.title.split("—")[0].trim()}
            </button>
          ))}
        </div>

        {/* Day Detail */}
        {currentDay && (
          <div>
            <div style={{
              background: "linear-gradient(135deg, rgba(232,100,12,0.12), rgba(201,150,42,0.06))",
              border: "1px solid rgba(232,100,12,0.2)",
              borderRadius: "16px", padding: "28px", marginBottom: "32px"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <div style={{
                  background: "var(--saffron)", color: "#fff",
                  width: "48px", height: "48px", borderRadius: "12px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "Playfair Display, serif", fontWeight: 900, fontSize: "20px"
                }}>{currentDay.day}</div>
                <div>
                  <h2 style={{ fontSize: "24px", marginBottom: "4px" }}>{currentDay.title}</h2>
                  <span className="tag tag-experience">🎯 Theme: {currentDay.theme}</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div style={{ position: "relative" }}>
              {/* Vertical line */}
              <div style={{
                position: "absolute", left: "22px", top: "0", bottom: "0",
                width: "2px", background: "linear-gradient(to bottom, var(--saffron), transparent)"
              }} />

              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {currentDay.slots.map((slot, i) => (
                  <div key={i} style={{ display: "flex", gap: "24px", paddingBottom: "0" }}>
                    {/* Timeline dot */}
                    <div style={{ flexShrink: 0, width: "46px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div style={{
                        width: "14px", height: "14px", borderRadius: "50%",
                        background: "var(--saffron)", border: "3px solid var(--deep)",
                        marginTop: "24px", zIndex: 1, flexShrink: 0
                      }} />
                    </div>

                    {/* Card */}
                    <div style={{
                      flex: 1, background: "var(--card)", border: "1px solid var(--card-border)",
                      borderRadius: "14px", padding: "20px 24px", marginBottom: "16px",
                      transition: "border-color 0.2s"
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px", flexWrap: "wrap" }}>
                        <span style={{
                          background: "rgba(232,100,12,0.1)", color: "var(--saffron)",
                          padding: "4px 12px", borderRadius: "6px",
                          fontSize: "13px", fontWeight: 700, fontFamily: "monospace"
                        }}>{slot.time}</span>
                        <span style={{ fontSize: "20px" }}>{typeIcons[slot.type] || "📍"}</span>
                        <h3 style={{ fontSize: "17px", fontWeight: 600 }}>{slot.activity}</h3>
                        <span className={`tag tag-${slot.type}`}>{slot.type}</span>
                      </div>

                      <div style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "8px" }}>
                        📍 {slot.place}
                      </div>

                      <p style={{ color: "var(--text-subtle)", fontSize: "14px", lineHeight: "1.7" }}>
                        {slot.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Budget CTA */}
        <div style={{
          marginTop: "56px", background: "linear-gradient(135deg, rgba(201,150,42,0.1), rgba(232,100,12,0.06))",
          border: "1px solid rgba(201,150,42,0.2)", borderRadius: "16px",
          padding: "36px", textAlign: "center"
        }}>
          <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>How much will this trip cost?</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>Get a detailed budget estimate for your {days}-day trip to {cityInfo?.name}.</p>
          <Link to={`/budget?city=${id}&days=${days}`} style={{
            background: "var(--saffron)", color: "#fff",
            padding: "14px 36px", borderRadius: "8px",
            fontWeight: 600, fontSize: "15px", display: "inline-block"
          }}>💰 Estimate Budget →</Link>
        </div>
      </div>
    </div>
  );
}