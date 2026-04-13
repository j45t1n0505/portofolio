import ProgressBar from "../ui/ProgressBar";

export default function Skills() {
  return (
    <section id="skills" style={{
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "80px 24px",
      color: "#ffffff",
      animation: "fadeInUp 0.8s ease-out"
    }}>
      <h2 style={{ 
        fontSize: "36px", 
        fontWeight: "bold", 
        marginBottom: "40px",
        color: "#ff003c",
        animation: "fadeInUp 0.8s ease-out",
        transition: "all 0.3s ease", 
        cursor: "default"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.textShadow = "0 0 20px rgba(255, 0, 60, 0.8)";
        e.currentTarget.style.transform = "scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.textShadow = "none";
        e.currentTarget.style.transform = "scale(1)";
      }}>Keahlian</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
        <div style={{ 
          animation: "fadeInUp 0.8s ease-out 0.2s both",
          transition: "all 0.4s ease",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid rgba(255, 0, 60, 0.2)",
          cursor: "pointer"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.6)";
          e.currentTarget.style.background = "rgba(255, 0, 60, 0.05)";
          e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 0, 60, 0.3)";
          e.currentTarget.style.transform = "translateY(-5px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.2)";
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.boxShadow = "none";
          e.currentTarget.style.transform = "translateY(0)";
        }}>
          <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "24px", color: "#ff003c" }}>Technical Skills</h3>
          <ProgressBar label="IT" value={63} />
          <ProgressBar label="ERP Development" value={75} />
          <ProgressBar label="Web Development" value={80} />
          <ProgressBar label="React & JavaScript" value={85} />
        </div>

        <div style={{ 
          animation: "fadeInUp 0.8s ease-out 0.4s both",
          transition: "all 0.4s ease",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid rgba(255, 0, 60, 0.2)",
          cursor: "pointer"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.6)";
          e.currentTarget.style.background = "rgba(255, 0, 60, 0.05)";
          e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 0, 60, 0.3)";
          e.currentTarget.style.transform = "translateY(-5px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.2)";
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.boxShadow = "none";
          e.currentTarget.style.transform = "translateY(0)";
        }}>
          <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "24px", color: "#ff003c" }}>Soft Skills</h3>
          <ProgressBar label="Manajemen Tim" value={72} />
          <ProgressBar label="Komunikasi" value={78} />
          <ProgressBar label="Problem Solving" value={82} />
          <ProgressBar label="Leadership" value={75} />
        </div>
      </div>
    </section>
  );
}
