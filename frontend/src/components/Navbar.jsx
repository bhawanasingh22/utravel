import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/budget", label: "Budget Planner" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(13,12,10,0.92)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(201,150,42,0.15)",
      padding: "0 24px", height: "64px",
      display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "22px" }}>🗺️</span>
        <span style={{ fontFamily: "Playfair Display, serif", fontSize: "22px", fontWeight: 700, color: "#f5f0e8" }}>
          U<span style={{ color: "#e8640c" }}>travel</span>
        </span>
      </Link>

      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
        {links.map(l => (
          <Link key={l.to} to={l.to} style={{
            color: pathname === l.to ? "#e8640c" : "#a09880",
            fontWeight: 500, fontSize: "15px",
            transition: "color 0.2s",
            borderBottom: pathname === l.to ? "2px solid #e8640c" : "none",
            paddingBottom: "2px"
          }}>{l.label}</Link>
        ))}
      </div>
    </nav>
  );
}