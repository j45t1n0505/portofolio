import { useState, useEffect, useRef } from "react";

export default function ProgressBar({ label, value }) {
  const [displayValue, setDisplayValue] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setDisplayValue(value), 100);
        }
      },
      { threshold: 0.3 }
    );
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    
    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [value]);

  return (
    <div 
      ref={containerRef}
      style={{ 
        marginBottom: "20px",
        animation: "fadeInUp 0.8s ease-out"
      }}
    >
      <p style={{ 
        marginBottom: "8px", 
        color: "#ffffff", 
        fontWeight: "500",
        transition: "all 0.3s ease",
        cursor: "pointer",
        padding: "4px 8px",
        borderRadius: "4px"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#ff003c";
        e.currentTarget.style.background = "rgba(255, 0, 60, 0.1)";
        e.currentTarget.style.transform = "translateX(5px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "#ffffff";
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.transform = "translateX(0)";
      }}>
        {label} <span style={{ color: "#ff003c", float: "right" }}>{displayValue}%</span>
      </p>
      <div 
        style={{ 
          width: "100%", 
          height: "12px", 
          background: "rgba(255, 0, 60, 0.15)", 
          borderRadius: "6px", 
          overflow: "hidden",
          boxShadow: "inset 0 0 10px rgba(255, 0, 60, 0.2)"
        }}
      >
        <div
          style={{
            height: "12px",
            background: "linear-gradient(90deg, #ff003c, #ff6b9d)",
            width: `${displayValue}%`,
            borderRadius: "6px",
            boxShadow: "0 0 20px rgba(255, 0, 60, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.2)",
            transition: "width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)"
          }}
        />
      </div>
    </div>
  );
}
