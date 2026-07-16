import { createContext, useContext, useRef } from "react";

const MusicContext = createContext();

export const useMusic = () => useContext(MusicContext);

export default function MusicProvider({ children }) {
  const audioRef = useRef(null);

  // Create the audio only once
  if (!audioRef.current) {
    audioRef.current = new Audio("/romantic.mp3");
    audioRef.current.loop = false; // Play only once
    audioRef.current.volume = 0.5;
  }

  const playMusic = async () => {
    try {
      if (audioRef.current.paused) {
        await audioRef.current.play();
      }
    } catch (err) {
      console.error("Music play failed:", err);
    }
  };

  const pauseMusic = () => {
    if (!audioRef.current.paused) {
      audioRef.current.pause();
    }
  };

  const stopMusic = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  const restartMusic = async () => {
    try {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } catch (err) {
      console.error("Music restart failed:", err);
    }
  };

  return (
    <MusicContext.Provider
      value={{
        playMusic,
        pauseMusic,
        stopMusic,
        restartMusic,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}