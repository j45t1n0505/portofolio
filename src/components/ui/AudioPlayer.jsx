import { useState, useRef, useEffect } from "react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolumeControl, setShowVolumeControl] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      try {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch((error) => {
            console.error("Audio play error:", error);
            setIsPlaying(false);
          });
        }
      } catch (error) {
        console.error("Toggle play error:", error);
      }
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  const handleAudioPlay = () => {
    setIsPlaying(true);
  };

  const handleAudioPause = () => {
    setIsPlaying(false);
  };

  return (
    <div style={{
      position: "fixed",
      bottom: "30px",
      right: "30px",
      zIndex: 40,
      display: "flex",
      alignItems: "center",
      gap: "12px"
    }}>
      {/* Volume Control */}
      {showVolumeControl && (
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
          style={{
            width: "100px",
            cursor: "pointer",
            accentColor: "#ff003c",
            animation: "fadeInUp 0.3s ease-out"
          }}
        />
      )}

      {/* Play/Pause Button */}
      <button
        onClick={togglePlay}
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          border: "2px solid #ff003c",
          background: "rgba(255, 0, 60, 0.1)",
          color: "#ff003c",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "20px",
          transition: "all 0.3s ease",
          boxShadow: "0 0 20px rgba(255, 0, 60, 0.4)",
          backdropFilter: "blur(10px)"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 0, 60, 0.8), inset 0 0 15px rgba(255, 0, 60, 0.3)";
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.background = "rgba(255, 0, 60, 0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "0 0 20px rgba(255, 0, 60, 0.4)";
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.background = "rgba(255, 0, 60, 0.1)";
        }}
      >
        {isPlaying ? "⏸" : "▶"}
      </button>

      {/* Volume Button */}
      <button
        onClick={() => setShowVolumeControl(!showVolumeControl)}
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          border: "2px solid #ff003c",
          background: "rgba(255, 0, 60, 0.1)",
          color: "#ff003c",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "20px",
          transition: "all 0.3s ease",
          boxShadow: "0 0 20px rgba(255, 0, 60, 0.4)",
          backdropFilter: "blur(10px)"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 0, 60, 0.8), inset 0 0 15px rgba(255, 0, 60, 0.3)";
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.background = "rgba(255, 0, 60, 0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "0 0 20px rgba(255, 0, 60, 0.4)";
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.background = "rgba(255, 0, 60, 0.1)";
        }}
      >
        🔊
      </button>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        loop
        preload="metadata"
        style={{ display: "none" }}
        onPlay={handleAudioPlay}
        onPause={handleAudioPause}
        onError={(e) => console.error("Audio error:", e)}
      >
        <source src="/portofolio/music/background-music.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
