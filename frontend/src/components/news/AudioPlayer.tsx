import { Play, Pause, Square, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface AudioPlayerProps {
  articleId: string;
  title: string;
  summary: string;
}

const AudioPlayer = ({ articleId, title, summary }: AudioPlayerProps) => {
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio object once
    if (!audioRef.current) {
      const url = `http://localhost:8012/audio?id=${articleId}&text=${encodeURIComponent(summary)}`;
      audioRef.current = new Audio(url);
      
      audioRef.current.addEventListener("timeupdate", () => {
        if (audioRef.current && audioRef.current.duration) {
          setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
        }
      });
      
      audioRef.current.addEventListener("ended", () => {
        setPlaying(false);
        setProgress(0);
      });
      
      audioRef.current.addEventListener("playing", () => {
        setLoading(false);
        setPlaying(true);
      });
      
      audioRef.current.addEventListener("waiting", () => {
        setLoading(true);
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [articleId, summary]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      setLoading(true);
      audioRef.current.play().catch(e => {
        console.error("Audio playback error:", e);
        setLoading(false);
        setPlaying(false);
      });
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlaying(false);
    setProgress(0);
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/60 border border-border/40">
      <button
        onClick={togglePlay}
        disabled={loading}
        className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center hover:bg-primary/25 transition-colors shrink-0 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 text-primary animate-spin" />
        ) : playing ? (
          <Pause className="w-3.5 h-3.5 text-primary" />
        ) : (
          <Play className="w-3.5 h-3.5 text-primary ml-0.5" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground truncate mb-1.5 text-ellipsis">{title}</p>
        <div className="h-1 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Waveform bars */}
      <div className="flex items-center gap-0.5 h-6">
        {[0.6, 1, 0.4, 0.8, 0.5, 0.9, 0.3].map((h, i) => (
          <div
            key={i}
            className="w-0.5 rounded-full bg-primary/40"
            style={{
              height: `${h * 100}%`,
              animation: playing && !loading ? `pulse-bar 0.8s ease-in-out ${i * 0.1}s infinite` : "none",
              transform: playing && !loading ? undefined : `scaleY(${h * 0.5})`,
              transition: "transform 0.3s",
            }}
          />
        ))}
      </div>

      {(playing || progress > 0) && (
        <button
          onClick={handleStop}
          className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0"
        >
          <Square className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};

export default AudioPlayer;
