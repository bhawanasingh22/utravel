export default function Footer() {
  return (
    <footer style={{
      background: "#0a0908",
      borderTop: "1px solid rgba(201,150,42,0.15)",
      padding: "48px 24px",
      textAlign: "center",
      marginTop: "80px"
    }}>
      <div style={{ fontFamily: "Playfair Display, serif", fontSize: "28px", fontWeight: 700, marginBottom: "12px" }}>
        U<span style={{ color: "#e8640c" }}>travel</span>
      </div>
      <p style={{ color: "#6b6050", fontSize: "14px", marginBottom: "8px" }}>
        Smart City Tour Planner — GLA University, Mathura
      </p>
      <p style={{ color: "#4a4035", fontSize: "13px" }}>
        Bhawana Singh · Bulbul Soni · Chhayank Baghel — Group 51
      </p>
      <p style={{ color: "#4a4035", fontSize: "13px", marginTop: "8px" }}>
        Under supervision of Mr. Kaushik Chaudhary, Dept. of CEA
      </p>
    </footer>
  );
}