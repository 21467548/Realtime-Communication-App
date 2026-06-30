import { useState } from "react";
import "./ScreenShare.css";
export default function ScreenShare() {
  const [isSharing, setIsSharing] = useState(false);

  const startScreenShare = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      setIsSharing(true);

      // Screen sharing stop hone par
      stream.getVideoTracks()[0].onended = () => {
        setIsSharing(false);
      };
    } catch (error) {
      console.error("Screen sharing failed:", error);
      alert("Unable to start screen sharing.");
    }
  };

  return (
    <div className="screen-share">
      <button onClick={startScreenShare}>
        {isSharing ? "🖥️ Sharing Screen..." : "🖥️ Share Screen"}
      </button>
    </div>
  );
}