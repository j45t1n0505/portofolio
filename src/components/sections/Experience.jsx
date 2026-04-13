export default function Experience() {
  const experiences = [
    {
      title: "Software Developer",
      company: "SMKS Al-Madani",
      period: "2025 - Sekarang",
      description: "Mengembangkan aplikasi web dan enterprise solutions"
    },
    {
      title: "Konsultan IT",
      company: "SMKS Al-Madani",
      period: "2026 - Sekarang",
      description: "Memberikan konsultasi teknologi dan strategi digital"
    }
  ];

  return (
    <section id="experience" style={{
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "80px 24px",
      color: "#ffffff"
    }}>
      <h2 style={{ 
        fontSize: "36px", 
        fontWeight: "bold", 
        marginBottom: "40px",
        color: "#ff003c",
        animation: "fadeInUp 0.8s ease-out"
      }}>Pengalaman</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {experiences.map((exp, idx) => (
          <div 
            key={idx}
            style={{
              padding: "24px",
              borderRadius: "16px",
              border: "1px solid rgba(255, 0, 60, 0.3)",
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(20px)",
              transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
              cursor: "pointer",
              animation: `fadeInUp 0.8s ease-out ${idx * 0.2}s both`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 40px rgba(255, 0, 60, 0.5), inset 0 0 20px rgba(255, 0, 60, 0.1)";
              e.currentTarget.style.transform = "scale(1.02) translateY(-5px)";
              e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.8)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "scale(1) translateY(0)";
              e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.3)";
            }}
          >
            <h3 style={{ fontSize: "24px", fontWeight: "600", color: "#ff003c", marginBottom: "8px" }}>
              {exp.title}
            </h3>
            <p style={{ color: "#aaaaaa", marginBottom: "4px" }}>{exp.company}</p>
            <p style={{ fontSize: "14px", color: "#777777", marginBottom: "12px" }}>{exp.period}</p>
            <p style={{ color: "#cccccc" }}>{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
