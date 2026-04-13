export default function Navbar() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      width: "100%",
      background: "rgba(5, 5, 5, 0.95)",
      backdropFilter: "blur(20px)",
      zIndex: 50,
      borderBottom: "1px solid rgba(255, 0, 60, 0.3)",
      padding: "16px 0",
      animation: "slideIn 0.6s ease-out"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h1 style={{ 
          fontSize: "24px", 
          fontWeight: "bold", 
          color: "#ff003c",
          transition: "all 0.3s ease",
          cursor: "pointer",
          padding: "8px 12px",
          borderRadius: "8px"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.textShadow = "0 0 20px rgba(255, 0, 60, 0.8)";
          e.currentTarget.style.background = "rgba(255, 0, 60, 0.1)";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.textShadow = "none";
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.transform = "scale(1)";
        }}>Justine Khalid</h1>
        <div style={{ display: "flex", gap: "24px", color: "#ffffff" }}>
          {["About", "Experience", "Skills", "Contact"].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              style={{
                textDecoration: "none",
                color: "#ffffff",
                cursor: "pointer",
                transition: "all 0.4s ease",
                position: "relative",
                padding: "8px 12px",
                borderRadius: "6px"
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "#ff003c";
                e.target.style.textShadow = "0 0 15px rgba(255, 0, 60, 0.8)";
                e.target.style.background = "rgba(255, 0, 60, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#ffffff";
                e.target.style.textShadow = "none";
                e.target.style.background = "transparent";
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
