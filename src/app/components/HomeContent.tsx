"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const Garden = dynamic(() => import("@/app/components/garden/Garden"), {
  ssr: false,
  loading: () => <div className="home-garden-loading" />,
});

const LIGHTHOUSE_AUDIO_SRC = "/story/media/audio/heaven-on-earth.m4a";
const LIGHTHOUSE_AUDIO_VOLUME = 0.45;

export default function HomeContent() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(LIGHTHOUSE_AUDIO_SRC);
    audio.preload = "metadata";
    audio.loop = false;
    audio.volume = LIGHTHOUSE_AUDIO_VOLUME;
    audioRef.current = audio;

    const handleEnded = () => {
      isPlayingRef.current = false;
      audio.currentTime = 0;
    };
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const playLighthouseAudio = () => {
    const audio = audioRef.current;
    if (!audio || isPlayingRef.current) return;

    isPlayingRef.current = true;
    audio.currentTime = 0;
    audio.play().catch(() => {
      isPlayingRef.current = false;
    });
  };

  return (
    <main className="home-page">
      <section id="top" className="home-garden">
        <Garden onLighthouseClick={playLighthouseAudio} />
      </section>
    </main>
  );
}
