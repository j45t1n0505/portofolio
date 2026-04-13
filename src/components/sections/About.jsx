export default function About() {
  return (
    <section id="about" style={{
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "80px 24px",
      color: "#ffffff",
      animation: "fadeInUp 0.8s ease-out"
    }}>
      <h2 style={{ 
        fontSize: "36px", 
        fontWeight: "bold", 
        marginBottom: "24px",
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
      }}>Tentang Saya</h2>
      
      <p style={{ 
        fontSize: "18px", 
        color: "#cccccc", 
        marginBottom: "20px", 
        lineHeight: "1.8",
        animation: "fadeInUp 0.8s ease-out 0.2s both",
        transition: "all 0.4s ease",
        padding: "16px",
        borderRadius: "8px",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#ff003c";
        e.currentTarget.style.background = "rgba(255, 0, 60, 0.1)";
        e.currentTarget.style.transform = "translateX(10px)";
        e.currentTarget.style.boxShadow = "inset 0 0 20px rgba(255, 0, 60, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "#cccccc";
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.transform = "translateX(0)";
        e.currentTarget.style.boxShadow = "none";
      }}>
        Saya adalah seorang Konsultan IT dan Software Developer yang berpengalaman dalam mengembangkan solusi enterprise. 
        Dengan keahlian dalam manajemen tim dan ERP development, saya telah membantu berbagai organisasi dalam transformasi digital mereka.
      </p>

      <p style={{ 
        fontSize: "18px", 
        color: "#cccccc", 
        lineHeight: "1.8",
        animation: "fadeInUp 0.8s ease-out 0.4s both",
        transition: "all 0.4s ease",
        padding: "16px",
        borderRadius: "8px",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#ff003c";
        e.currentTarget.style.background = "rgba(255, 0, 60, 0.1)";
        e.currentTarget.style.transform = "translateX(10px)";
        e.currentTarget.style.boxShadow = "inset 0 0 20px rgba(255, 0, 60, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "#cccccc";
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.transform = "translateX(0)";
        e.currentTarget.style.boxShadow = "none";
      }}>
        Fokus utama saya adalah menciptakan aplikasi yang tidak hanya fungsional tetapi juga memberikan pengalaman pengguna yang exceptional.
      </p>
    </section>
  );
}
