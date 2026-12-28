"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, VolumeX } from "lucide-react";
import s from "./cofre.module.css";

const pausedKey = "cofre-music-paused-v1";

function rememberPause(paused: boolean) {
  try {
    if (paused) sessionStorage.setItem(pausedKey, "1");
    else sessionStorage.removeItem(pausedKey);
  } catch {
    // A pausa continua valendo na página se o navegador bloquear o armazenamento.
  }
}

export default function Soundtrack({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const interacted = useRef(false);

  useEffect(() => {
    const track = audio.current;
    if (!track) return;
    let stopped = false;
    let paused = false;
    try {
      paused = sessionStorage.getItem(pausedKey) === "1";
    } catch {
      // Sem preferência salva, vale a política de reprodução do navegador.
    }

    function firstTap(event: MouseEvent) {
      if (interacted.current || !event.isTrusted) return;
      if (!(event.target instanceof Element)) return;
      if (button.current?.contains(event.target)) return;
      if (
        !event.target.closest("main") ||
        event.target.closest(
          "aside, footer, dialog, #reels, a[target], a[href^='https:']",
        )
      )
        return;
      document.removeEventListener("click", firstTap);
      void track?.play().catch(() => {});
    }

    if (!paused) {
      void track.play().catch((error: DOMException) => {
        if (
          !stopped &&
          !interacted.current &&
          error.name === "NotAllowedError"
        ) {
          document.addEventListener("click", firstTap);
        }
      });
    }
    return () => {
      stopped = true;
      document.removeEventListener("click", firstTap);
      track.pause();
    };
  }, [src, failed]);

  function toggle() {
    const track = audio.current;
    if (!track) return;
    interacted.current = true;
    if (track.paused) {
      void track
        .play()
        .then(() => rememberPause(false))
        .catch(() => {});
    } else {
      track.pause();
      rememberPause(true);
    }
  }

  if (failed) return null;
  const label = playing ? "Pausar música" : "Tocar música";
  return (
    <>
      <audio
        ref={audio}
        src={src}
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        ref={button}
        className={s.music}
        data-playing={playing}
        onClick={toggle}
        aria-label={label}
        title={label}
      >
        {playing ? (
          <Pause size={17} fill="currentColor" aria-hidden />
        ) : (
          <VolumeX size={19} aria-hidden />
        )}
        <span>{label}</span>
      </button>
    </>
  );
}
