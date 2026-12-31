"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { reels, type Film } from "./catalog";
import styles from "./showcase.module.css";

type PreviewProps = {
  reel: Film;
  listening: boolean;
  onToggle: (video: HTMLVideoElement, src: string) => void;
};

function Preview({ reel, listening, onToggle }: PreviewProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const action = listening ? "Silenciar" : "Assistir";

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (!player.muted) return;
      if (!visible || document.hidden || motion.matches) {
        player.pause();
        return;
      }
      if (!player.getAttribute("src")) player.src = reel.preview;
      void player.play().catch(() => {
        /* Mantém a capa e o play manual. */
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.025;
        sync();
      },
      { threshold: 0.025 },
    );
    observer.observe(player);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reel]);

  return (
    <li id={"reel-" + reel.id} className={styles.cell}>
      <div className={styles.frame}>
        <video
          ref={video}
          id={"filme-" + reel.id}
          aria-label={reel.title}
          muted
          loop
          playsInline
          preload="none"
          width="540"
          height="960"
          poster={reel.poster}
          onPlaying={() => setLoading(false)}
          onWaiting={() => setLoading(true)}
          onError={() => {
            if (listening) setFailed(true);
          }}
        />
        <span
          className={styles.count}
          aria-label={reel.views + " visualizações"}
        >
          <Play size={12} fill="currentColor" aria-hidden />
          {reel.views}
        </span>
        <span className={styles.time}>{reel.duration}</span>
        <button
          type="button"
          data-reel-sound
          className={styles.sound}
          aria-label={action + " — " + reel.title}
          aria-controls={"filme-" + reel.id}
          onClick={() => {
            if (!video.current) return;
            setFailed(false);
            setLoading(!listening);
            onToggle(video.current, reel.video);
          }}
        >
          <span>
            {listening ? (
              <VolumeX size={17} aria-hidden />
            ) : (
              <Volume2 size={17} aria-hidden />
            )}
            {listening && loading
              ? "Carregando…"
              : failed
                ? "Tentar de novo"
                : action}
          </span>
        </button>
      </div>
      <a
        className={styles.caption}
        href={reel.instagram}
        rel="noopener noreferrer"
        target="_blank"
        aria-label={"Ver " + reel.title + " no Instagram"}
      >
        {reel.title} <ArrowUpRight size={17} aria-hidden />
      </a>
    </li>
  );
}

export default function Reels() {
  const strip = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<HTMLVideoElement | null>(null);

  useEffect(() => {
    // Alinha a capa escolhida no topo ao início da lista, inclusive no desktop.
    const focusPoster = () => {
      const list = strip.current;
      if (!list) return;
      const { hash } = window.location;
      const chosen = Array.from(list.children).find(
        (item) => "#" + item.id === hash,
      );
      if (
        chosen instanceof HTMLElement &&
        list.firstElementChild instanceof HTMLElement
      ) {
        list.scrollTo({
          left: chosen.offsetLeft - list.firstElementChild.offsetLeft,
        });
      }
    };
    focusPoster();
    window.addEventListener("hashchange", focusPoster);
    return () => window.removeEventListener("hashchange", focusPoster);
  }, []);

  function silence(video: HTMLVideoElement) {
    video.muted = true;
    setActive((current) => (current === video ? null : current));
  }

  function toggle(video: HTMLVideoElement, src: string) {
    if (active) {
      silence(active);
      if (active === video) return;
    }

    // Um toque na borda do carrossel também deve abrir a cena inteira.
    const rect = video.getBoundingClientRect();
    if (
      rect.left < 0 ||
      rect.right > window.innerWidth ||
      rect.top < 0 ||
      rect.bottom > window.innerHeight
    ) {
      video.scrollIntoView({
        behavior: "instant",
        block: "center",
        inline: "nearest",
      });
    }

    // O navegador precisa receber play() no próprio gesto, inclusive no iPhone.
    if (video.getAttribute("src") !== src || video.error) video.src = src;
    video.currentTime = 0;
    video.muted = false;
    setActive(video);
    void video.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") silence(video);
    });
  }

  useEffect(() => {
    if (!active) return;
    const video = active;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.4) silence(video);
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    function onError() {
      silence(video);
    }
    video.addEventListener("error", onError);
    function onVisibilityChange() {
      if (document.hidden) silence(video);
    }
    // O som da novelinha tem prioridade sobre a trilha opcional da página.
    const background = document.querySelector<HTMLMediaElement>(
      "#inicio [data-soundtrack]",
    );
    if (background) {
      background.setAttribute("data-reel-active", "");
      background.muted = true;
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (background) {
        background.removeAttribute("data-reel-active");
        background.muted = false;
      }
    };
  }, [active]);

  function step(direction: -1 | 1) {
    if (active) silence(active);
    const container = strip.current;
    if (!container || container.children.length < 2) return;
    const cells = Array.from(container.children) as HTMLElement[];
    const { scrollLeft, scrollWidth, clientWidth } = container;
    const end = scrollWidth - clientWidth;
    const stops = cells.map((cell) =>
      Math.min(cell.offsetLeft - cells[0].offsetLeft, end),
    );
    // The last card snaps to the right edge when several cards fit on screen.
    const left =
      direction === 1
        ? (stops.find((x) => x > scrollLeft + 1) ?? 0)
        : (stops.reverse().find((x) => x < scrollLeft - 1) ?? end);
    container.scrollTo({ left });
  }

  return (
    <section id="reels" className={styles.reels} aria-labelledby="titulo-reels">
      <div className={styles.head}>
        <div>
          <p className={styles.label}>@eusoier · {reels.length} Reels</p>
          <h2 id="titulo-reels">
            Minhas <em>novelinhas.</em>
          </h2>
        </div>
        <div className={styles.navigation}>
          <button
            type="button"
            aria-label="Reel anterior"
            onClick={() => step(-1)}
          >
            <ChevronLeft aria-hidden size={20} />
          </button>
          <button
            type="button"
            aria-label="Próximo Reel"
            onClick={() => step(1)}
          >
            <ChevronRight aria-hidden size={20} />
          </button>
        </div>
      </div>
      <ul className={styles.strip} ref={strip}>
        {reels.map((reel) => (
          <Preview
            key={reel.id}
            reel={reel}
            listening={active?.id === "filme-" + reel.id}
            onToggle={toggle}
          />
        ))}
      </ul>
      <p className={styles.note}>
        Views de cada Reel no Instagram até 30/12/2026. Os números do topo são
        do meu perfil em 48 horas.
      </p>
    </section>
  );
}
