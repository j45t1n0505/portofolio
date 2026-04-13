import "./styles/global.css";
import Home from "./pages/Home";
import AudioPlayer from "./components/ui/AudioPlayer";

export default function App() {
  return (
    <div 
      style={{
        background: "#050505",
        minHeight: "100vh",
        width: "100%",
        color: "#ffffff"
      }}
    >
      <Home />
      <AudioPlayer />
    </div>
  );
}
