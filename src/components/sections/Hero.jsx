import NeonButton from "../ui/NeonButton";

export default function Hero() {
  return (
    <section style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      marginTop: "60px",
      background: "linear-gradient(180deg, rgba(255,0,60,0.08) 0%, transparent 100%)",
      position: "relative"
    }}>
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "bold",
          color: "#ffffff",
          margin: "0 0 16px 0",
          animation: "fadeInUp 0.8s ease-out",
          textShadow: "0 0 30px rgba(255, 0, 60, 0.3)",
          transition: "all 0.4s ease",
          cursor: "default"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.textShadow = "0 0 40px rgba(255, 0, 60, 0.9)";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.textShadow = "0 0 30px rgba(255, 0, 60, 0.3)";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Justine Khalid
      </h1>

      <p
        style={{
          color: "#ff003c",
          marginTop: "16px",
          fontSize: "20px",
          marginBottom: "32px",
          animation: "fadeInUp 0.8s ease-out 0.2s both",
          fontWeight: "500",
          transition: "all 0.4s ease",
          cursor: "default"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.fontSize = "22px";
          e.currentTarget.style.textShadow = "0 0 20px rgba(255, 0, 60, 0.8)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.fontSize = "20px";
          e.currentTarget.style.textShadow = "none";
        }}
      >
        Konsultan IT / Software Developer
      </p>

      <div style={{ display: "flex", gap: "16px", animation: "fadeInUp 0.8s ease-out 0.4s both" }}>
        <NeonButton onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
          Contact Me
        </NeonButton>
        <NeonButton onClick={() => window.open("https://github.com/j45t1n0505", "_blank")}>
          GitHub
        </NeonButton>
      </div>

      <div
        style={{ 
          position: "absolute", 
          bottom: "20px",
          animation: "bounce 2s infinite",
          opacity: 0.7,
          transition: "all 0.3s ease",
          cursor: "pointer"
        }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = "1";
          e.currentTarget.style.transform = "scale(1.3) translateY(5px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = "0.7";
          e.currentTarget.style.transform = "scale(1) translateY(0)";
        }}
      >
        <svg style={{ width: "24px", height: "24px", color: "#ff003c", stroke: "currentColor" }} fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
