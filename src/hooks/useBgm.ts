import { useCallback, useEffect, useRef, useState } from "react";

const BGM_SRC = "/audio/bgm.mp3";

export function useBgm() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(BGM_SRC);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Browsers block audio.play() until a real user gesture. Call this from
  // click handlers (landing CTA, the mute toggle); failures are swallowed
  // since the next gesture will simply retry.
  const start = useCallback(() => {
    audioRef.current?.play().catch(() => {});
  }, []);

  // A resumed session (page refresh mid-quiz, thanks to progress
  // persistence) skips the landing CTA entirely, so there's no guaranteed
  // gesture to start playback from. Catch the very first tap anywhere.
  useEffect(() => {
    const onFirstPointerDown = () => {
      start();
      document.removeEventListener("pointerdown", onFirstPointerDown);
    };
    document.addEventListener("pointerdown", onFirstPointerDown);
    return () => document.removeEventListener("pointerdown", onFirstPointerDown);
  }, [start]);

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (audioRef.current) audioRef.current.muted = next;
      if (!next) start();
      return next;
    });
  }, [start]);

  return { start, muted, toggleMuted };
}
