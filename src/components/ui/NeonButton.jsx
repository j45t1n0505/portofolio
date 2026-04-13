export default function NeonButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "12px 24px",
        border: "2px solid #ff003c",
        color: "#ff003c",
        borderRadius: "12px",
        boxShadow: "0 0 20px rgba(255, 0, 60, 0.6)",
        background: "transparent",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "600",
        transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        position: "relative",
        overflow: "hidden"
      }}
      onMouseEnter={(e) => {
        e.target.style.background = "#ff003c";
        e.target.style.color = "#000000";
        e.target.style.boxShadow = "0 0 40px rgba(255, 0, 60, 1), inset 0 0 20px rgba(255, 0, 60, 0.5)";
        e.target.style.transform = "scale(1.08)";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = "transparent";
        e.target.style.color = "#ff003c";
        e.target.style.boxShadow = "0 0 20px rgba(255, 0, 60, 0.6)";
        e.target.style.transform = "scale(1)";
      }}
    >
      {children}
    </button>
  );
}
