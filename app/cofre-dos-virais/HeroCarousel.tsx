"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { reels } from "./catalog";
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

export default function HeroCarousel() {
  const [center, setCenter] = useState(1);
  const track = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!visible || motion.matches || document.hidden) return;
      timer = window.setTimeout(() => {
        if (touch.current || node.querySelector(":focus-visible")) {
          schedule();
          return;
        }
        setCenter((index) => wrap(index + 1));
      }, interval);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(node);
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [center]);

  return (
    <div
      className={ui.posters}
      ref={track}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Novelinhas de Matheus Soier"
      onTouchStart={(event) => {
        const point = event.touches[0];
        touch.current =
          event.touches.length === 1
            ? { x: point.clientX, y: point.clientY }
            : null;
      }}
      onTouchCancel={() => {
        touch.current = null;
      }}
      onTouchEnd={(event) => {
        const origin = touch.current;
        touch.current = null;
        if (!origin) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - origin.x;
        if (
          Math.abs(dx) > Math.max(36, Math.abs(point.clientY - origin.y) * 1.4)
        ) {
          setCenter((index) => wrap(index + (dx < 0 ? 1 : -1)));
        }
      }}
    >
      {/* As duas capas nas pontas entram já carregadas, inclusive na volta ao início. */}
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
            <img
              src={reel.poster}
              width="540"
              height="960"
              fetchPriority={outside ? "low" : "high"}
              draggable={false}
              alt=""
            />
            <span>
              <Play fill="currentColor" size={13} aria-hidden /> {reel.views}
            </span>
          </a>
        );
      })}
    </div>
  );
}
