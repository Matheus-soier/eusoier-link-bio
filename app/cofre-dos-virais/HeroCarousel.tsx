"use client";

import { Eye } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { reels, type Film } from "./catalog";
import ui from "./cinema.module.css";

const covers = [
  "volta-pra-casa",
  "na-frente",
  "fora-da-foto",
  "a-ultima-agua",
  "me-espera",
  "viagem-das-amigas",
  "de-novo-mae",
  "amanha-vo",
].map((id) => reels.find((reel) => reel.id === id)!);

const wrap = (index: number) => (index + covers.length) % covers.length;
const interval = 3400;

function Clip({ reel, playing }: { reel: Film; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = ref.current;
    if (!player) return;
    if (!playing) {
      player.pause();
      return;
    }
    // As prévias de 4 s não têm faixa de áudio. O poster cobre o carregamento.
    player.muted = true;
    void player.play().catch(() => {
      // Em navegadores que bloqueiam autoplay, a capa continua visível.
    });
  }, [playing]);

  return (
    <video
      ref={ref}
      src={reel.preview}
      poster={reel.poster}
      width={360}
      height={640}
      autoPlay={playing}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      draggable={false}
    />
  );
}

export default function HeroCarousel() {
  const [center, setCenter] = useState(1);
  const [running, setRunning] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      setRunning(visible && !motion.matches && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      if (touch.current || track.current?.querySelector(":focus-visible"))
        return;
      setCenter((index) => wrap(index + 1));
    }, interval);
    return () => window.clearInterval(timer);
  }, [running, center]);

  return (
    <div
      className={ui.posters}
      ref={track}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Novelinhas de Matheus Soier"
      onPointerDown={() => {
        dragged.current = false;
      }}
      onClickCapture={(event) => {
        // Um arrasto não deve navegar até a âncora do Reel.
        if (dragged.current && event.detail !== 0) event.preventDefault();
      }}
      onTouchStart={(event) => {
        dragged.current = false;
        const point = event.touches[0];
        touch.current =
          event.touches.length === 1
            ? { x: point.clientX, y: point.clientY }
            : null;
      }}
      onTouchCancel={() => {
        touch.current = null;
        dragged.current = true;
      }}
      onTouchEnd={(event) => {
        const origin = touch.current;
        touch.current = null;
        if (!origin) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - origin.x;
        const dy = point.clientY - origin.y;
        dragged.current = Math.hypot(dx, dy) > 10;
        if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.4)) {
          setCenter((index) => wrap(index + (dx < 0 ? 1 : -1)));
        }
      }}
    >
      {/* Os três vídeos visíveis continuam rodando enquanto trocam de posição. */}
      {[-2, -1, 0, 1, 2].map((slot) => {
        const reel = covers[wrap(center + slot)];
        const outside = Math.abs(slot) === 2;
        return (
          <a
            key={reel.id}
            href={"#reel-" + reel.id}
            className={ui.still}
            data-slot={slot}
            aria-label={"Ver " + reel.title}
            aria-hidden={outside}
            tabIndex={outside ? -1 : 0}
            draggable={false}
          >
            <Clip reel={reel} playing={running && !outside} />
            <span>
              <Eye size={14} aria-hidden /> {reel.views}
            </span>
          </a>
        );
      })}
    </div>
  );
}
