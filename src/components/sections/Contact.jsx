export default function Contact() {
  const copy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const contacts = [
    { icon: "📧", label: "Email", value: "j45t1n0505@gmail.com" },
    { icon: "📱", label: "Phone", value: "+62895341225792" }
  ];

  return (
    <section id="contact" style={{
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
      }}>Hubungi Saya</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "40px" }}>
        {contacts.map((contact, idx) => (
          <div
            key={idx}
            onClick={() => copy(contact.value)}
            style={{
              padding: "24px",
              borderRadius: "16px",
              border: "1px solid rgba(255, 0, 60, 0.3)",
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(20px)",
              cursor: "pointer",
              transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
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
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
              <span style={{ fontSize: "24px", transition: "all 0.3s ease" }}>{contact.icon}</span>
              <span style={{ fontWeight: "600" }}>{contact.label}</span>
            </div>
            <p style={{ color: "#aaaaaa", marginBottom: "12px" }}>{contact.value}</p>
            <p style={{ fontSize: "14px", color: "#ff003c" }}>✂️ Klik untuk copy</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "24px", animation: "fadeInUp 0.8s ease-out 0.4s both" }}>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
           style={{
             padding: "16px",
             borderRadius: "8px",
             border: "2px solid rgba(255, 0, 60, 0.3)",
             transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
             cursor: "pointer",
             display: "flex",
             alignItems: "center",
             justifyContent: "center",
             fontSize: "24px",
             background: "rgba(255, 255, 255, 0.05)",
             backdropFilter: "blur(20px)"
           }}
           onMouseEnter={(e) => {
             e.currentTarget.style.borderColor = "#ff003c";
             e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 0, 60, 0.8), inset 0 0 15px rgba(255, 0, 60, 0.2)";
             e.currentTarget.style.transform = "scale(1.1) translateY(-3px)";
           }}
           onMouseLeave={(e) => {
             e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.3)";
             e.currentTarget.style.boxShadow = "none";
             e.currentTarget.style.transform = "scale(1) translateY(0)";
           }}
        >
          🐙
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" 
           style={{
             padding: "16px",
             borderRadius: "8px",
             border: "2px solid rgba(255, 0, 60, 0.3)",
             transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
             cursor: "pointer",
             display: "flex",
             alignItems: "center",
             justifyContent: "center",
             fontSize: "24px",
             background: "rgba(255, 255, 255, 0.05)",
             backdropFilter: "blur(20px)"
           }}
           onMouseEnter={(e) => {
             e.currentTarget.style.borderColor = "#ff003c";
             e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 0, 60, 0.8), inset 0 0 15px rgba(255, 0, 60, 0.2)";
             e.currentTarget.style.transform = "scale(1.1) translateY(-3px)";
           }}
           onMouseLeave={(e) => {
             e.currentTarget.style.borderColor = "rgba(255, 0, 60, 0.3)";
             e.currentTarget.style.boxShadow = "none";
             e.currentTarget.style.transform = "scale(1) translateY(0)";
           }}
        >
          💼
        </a>
      </div>
    </section>
  );
}
