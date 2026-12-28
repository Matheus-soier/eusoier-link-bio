"use client";

import { useLayoutEffect, useRef, useState } from "react";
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
  const player = useRef<HTMLVideoElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [failed, setFailed] = useState(false);

  useLayoutEffect(() => {
    const track = player.current;
    if (!track) return;
    // O autoplay nativo prepara a trilha em silêncio até ler a pausa da sessão.
    track.pause();
    if (track.currentTime > 0) track.currentTime = 0;
    let paused = false;
    try {
      paused = sessionStorage.getItem(pausedKey) === "1";
    } catch {
      // Sem preferência salva, vale a política de reprodução do navegador.
    }

    let stopped = false;
    function firstTap(event: Event) {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      if (button.current?.contains(event.target)) return;
      if (
        event instanceof KeyboardEvent &&
        event.key !== "Enter" &&
        event.key !== " "
      )
        return;
      // Ao abrir um Reel, a trilha só fica audível quando ele for silenciado.
      start(!!event.target.closest("[data-reel-sound]"));
    }

    function stopListening() {
      document.removeEventListener("click", firstTap, true);
      document.removeEventListener("keydown", firstTap, true);
    }

    function start(reel: boolean) {
      if (!track || stopped) return;
      stopListening();
      setNeedsTap(false);
      track.muted = reel;
      void track.play().catch((error: DOMException) => {
        if (stopped || error.name !== "NotAllowedError") return;
        setNeedsTap(true);
        document.addEventListener("click", firstTap, true);
        document.addEventListener("keydown", firstTap, true);
        // Alguns navegadores só permitem o início automático sem som.
        track.muted = true;
        void track.play().catch(() => {});
      });
    }

    if (!paused) start(false);
    const control = button.current;
    function toggle() {
      if (!track) return;
      if (
        track.paused ||
        (track.muted && !track.hasAttribute("data-reel-active"))
      ) {
        start(track.hasAttribute("data-reel-active"));
        rememberPause(false);
      } else {
        stopListening();
        track.pause();
        rememberPause(true);
      }
    }
    control?.addEventListener("click", toggle);
    return () => {
      stopped = true;
      stopListening();
      control?.removeEventListener("click", toggle);
      track.pause();
    };
  }, [src, failed]);

  if (failed) return null;
  const label = needsTap
    ? "Ativar som"
    : playing
      ? "Pausar música"
      : "Tocar música";
  return (
    <>
      {/* O player inline permite o início silencioso no Chrome. O arquivo contém só áudio. */}
      <video
        ref={player}
        data-soundtrack
        hidden
        aria-hidden="true"
        src={src}
        autoPlay
        playsInline
        muted
        loop
        preload="auto"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        ref={button}
        className={s.music}
        data-playing={playing}
        aria-label={label}
        title={label}
      >
        {playing && !needsTap ? (
          <Pause size={17} fill="currentColor" aria-hidden />
        ) : (
          <VolumeX size={19} aria-hidden />
        )}
        <span>{label}</span>
      </button>
    </>
  );
}
