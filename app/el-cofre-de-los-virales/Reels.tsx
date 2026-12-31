"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import styles from "../cofre-dos-virais/reels.module.css";

const reels = [
  {
    slug: "cachorro",
    views: ["2.8 M", "168 mil"],
    name: "De vuelta a casa",
    scene:
      "Farofa mira a Soier desde las nubes y pide volver a ser su perro. En la segunda parte, Nina pregunta si su perrita también puede volver.",
    // A continuação começa após os 2.030 quadros da primeira parte, a 24 fps.
    partTwoAt: 2030 / 24,
  },
  {
    slug: "viagem",
    views: ["3.3 M"],
    name: "Viaje de amigas",
    scene:
      "Jéssica se despide con la maleta en la mano. Soier lee un mensaje en la tableta y le cambia la cara. Después aparece manejando.",
  },
  {
    slug: "hoje",
    views: ["85.7 mil"],
    name: "Hoy no puedo",
    scene:
      "Soier responde a la invitación de sus amigos y llega en un auto rojo. Todos se detienen a mirar cuando baja.",
  },
  {
    slug: "pneu",
    views: ["2 M"],
    name: "La llanta pinchada",
    scene:
      "Jesús pincha la llanta del auto. Soier sale de casa celebrando y se lleva las manos a la cabeza cuando ve la rueda.",
  },
  {
    slug: "porta",
    views: ["585 mil"],
    name: "La puerta",
    scene:
      "Jesús sostiene la manija, llorando. Soier golpea el vidrio desde afuera del cuarto de hospital.",
  },
  {
    slug: "festa",
    views: ["179 mil"],
    name: "El que se quedó",
    scene:
      "Soier abre los brazos en la fiesta junto a la piscina. Un amigo lo abraza y los dos celebran con el grupo.",
  },
];

function Preview({
  reel,
  listening,
  onToggle,
}: {
  reel: (typeof reels)[number];
  listening: boolean;
  onToggle: (video: HTMLVideoElement, src: string) => void;
}) {
  const source = `/cofre-dos-virais/${reel.slug}`;
  const video = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inPartTwo, setInPartTwo] = useState(false);
  const { partTwoAt } = reel;
  const action = listening ? "Silenciar" : "Ver con sonido";

  return (
    <li className={styles.cell}>
      <div className={styles.screen} data-listening={listening}>
        <video
          ref={video}
          id={`reel-${reel.slug}`}
          autoPlay
          muted={!listening}
          loop
          playsInline
          disablePictureInPicture
          width={540}
          height={960}
          poster={`${source}.webp`}
          aria-label={reel.scene}
          onTimeUpdate={
            listening && partTwoAt
              ? (event) => {
                  setInPartTwo(event.currentTarget.currentTime >= partTwoAt);
                }
              : undefined
          }
          onPlaying={() => setLoading(false)}
          onWaiting={() => setLoading(true)}
          onError={(event) => {
            if (event.currentTarget.hasAttribute("src")) setFailed(true);
          }}
        >
          <source
            src={`${source}.mp4`}
            type="video/mp4"
            media="(prefers-reduced-motion: no-preference)"
          />
        </video>
        {listening && partTwoAt && (
          <button
            type="button"
            className={styles.jump}
            aria-controls={`reel-${reel.slug}`}
            aria-label={inPartTwo ? "Volver a la parte 1" : "Ir a la parte 2"}
            disabled={loading}
            onClick={() => {
              if (video.current)
                video.current.currentTime = inPartTwo ? 0 : partTwoAt;
            }}
          >
            {inPartTwo && <ChevronLeft size={16} aria-hidden />}
            {inPartTwo ? "Parte 1" : "Parte 2"}
            {!inPartTwo && <ChevronRight size={16} aria-hidden />}
          </button>
        )}
        {!listening && (
          <div className={styles.views}>
            {reel.views.map((count, i) => (
              <span key={i}>
                <Play size={12} fill="currentColor" aria-hidden />
                {partTwoAt && <b>Parte {i + 1} · </b>}
                {count} vistas
              </span>
            ))}
          </div>
        )}
        <div className={styles.caption}>
          <strong>{reel.name}</strong>
          {failed && (
            <span role="status">No se pudo cargar. Inténtalo de nuevo.</span>
          )}
          <button
            type="button"
            data-reel-sound
            className={styles.sound}
            aria-label={`${action} — ${reel.name}`}
            aria-controls={`reel-${reel.slug}`}
            onClick={() => {
              if (!video.current) return;
              setFailed(false);
              setInPartTwo(false);
              setLoading(!listening);
              onToggle(video.current, `${source}-completo.mp4`);
            }}
          >
            {listening ? (
              <VolumeX size={18} aria-hidden />
            ) : (
              <Volume2 size={18} aria-hidden />
            )}
            {listening && loading ? "Cargando…" : action}
          </button>
        </div>
      </div>
    </li>
  );
}

export default function Reels() {
  const strip = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<HTMLVideoElement | null>(null);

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
      <div className={styles.inner}>
        <h2 id="titulo-reels">
          <span>
            <em>+10 millones</em> de vistas
          </span>{" "}
          <span>en 24 horas.</span>{" "}
          <span>
            <em>+30 mil</em> seguidores.
          </span>
        </h2>
        <p className={styles.intro}>
          Estos son algunos de los videos. Hechos con IA, tal como te enseño en
          el Cofre.
        </p>
        <div className={styles.toolbar}>
          <span>
            <Film size={16} aria-hidden /> Mininovelas completas
          </span>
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
              aria-label="Reel siguiente"
              onClick={() => step(1)}
            >
              <ChevronRight aria-hidden size={20} />
            </button>
          </div>
        </div>
        <div className={styles.film}>
          <ul className={styles.strip} ref={strip}>
            {reels.map((reel) => (
              <Preview
                key={reel.slug}
                reel={reel}
                listening={active?.id === `reel-${reel.slug}`}
                onToggle={toggle}
              />
            ))}
          </ul>
        </div>
        <p className={styles.note}>
          Estos resultados son de mi perfil. Las vistas de cada Reel son las
          acumuladas hasta el 29/12/2026, según Instagram. Los Reels están en
          portugués porque mi perfil es de Brasil.
        </p>
      </div>
    </section>
  );
}
