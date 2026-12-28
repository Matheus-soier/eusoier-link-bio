"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  Pause,
  Play,
  RotateCcw,
  VolumeX,
} from "lucide-react";
import styles from "./reels.module.css";

const reels = [
  {
    slug: "pneu",
    name: "O pneu furado",
    views: "1,2 mi",
    post: "DhbmulSg2Kh",
    scene:
      "Jesus fura o pneu do carro. O Soier sai de casa comemorando e leva as mãos à cabeça quando vê a roda.",
  },
  {
    slug: "porta",
    name: "A porta",
    views: "506 mil",
    post: "DhbuMRoAo6j",
    scene:
      "Jesus segura a maçaneta, chorando. O Soier bate no vidro do lado de fora do quarto de hospital.",
  },
  {
    slug: "festa",
    name: "Quem ficou",
    views: "125 mil",
    post: "Dhb1sFDgLOY",
    scene:
      "O Soier abre os braços na festa à beira da piscina. Um amigo o abraça e os dois comemoram com a turma.",
  },
];

const actions = {
  ready: ["Assistir", Play],
  loading: ["Cancelar carregamento de", LoaderCircle],
  playing: ["Pausar", Pause],
  paused: ["Continuar", Play],
  ended: ["Rever", RotateCcw],
  error: ["Tentar novamente", RotateCcw],
} as const;

function Preview({
  reel,
  onStart,
}: {
  reel: (typeof reels)[number];
  onStart: (video: HTMLVideoElement) => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<keyof typeof actions>("ready");
  const [action, Icon] = actions[status];
  const source = `/cofre-dos-virais/${reel.slug}`;

  async function toggle() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      setStatus("paused");
      return;
    }
    if (player.error) player.load();
    if (player.ended) player.currentTime = 0;
    onStart(player);
    setStatus("loading");
    try {
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        setStatus("error");
    }
  }

  return (
    <li className={styles.cell}>
      <button
        type="button"
        className={styles.screen}
        id={`ver-${reel.slug}`}
        data-status={status}
        aria-label={`${action} o trecho de ${reel.name}, ${reel.views} visualizações`}
        aria-describedby={`cena-${reel.slug}`}
        onClick={toggle}
      >
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          width={540}
          height={960}
          src={`${source}.mp4`}
          poster={`${source}.webp`}
          onPlaying={() => setStatus("playing")}
          onPause={({ currentTarget }) =>
            setStatus(currentTarget.ended ? "ended" : "paused")
          }
          onEnded={() => setStatus("ended")}
          onError={() => setStatus("error")}
          onTimeUpdate={({ currentTarget: player }) => {
            if (progress.current && player.duration) {
              progress.current.style.transform = `scaleX(${player.currentTime / player.duration})`;
            }
          }}
        />
        <span className={styles.caption}>
          <span className={styles.control}>
            <Icon aria-hidden size={20} />
          </span>
          <span className={styles.label}>
            <strong>{reel.name}</strong>
            <span>{reel.views} visualizações</span>
          </span>
        </span>
        <span className={styles.progress} ref={progress} />
      </button>
      <span id={`cena-${reel.slug}`} className="sr-only">
        {reel.scene}
      </span>
      {status === "error" && <p role="alert">Não deu pra carregar o trecho.</p>}
      <a
        href={`https://www.instagram.com/eusoier/reel/${reel.post}/`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ${reel.name} no Instagram em nova aba`}
      >
        Ver no Instagram <ArrowUpRight size={15} aria-hidden />
      </a>
    </li>
  );
}

export default function Reels() {
  const strip = useRef<HTMLUListElement>(null);
  const activeVideo = useRef<HTMLVideoElement | null>(null);

  function onStart(player: HTMLVideoElement) {
    if (activeVideo.current !== player) activeVideo.current?.pause();
    activeVideo.current = player;
    const container = strip.current;
    if (container && container.scrollWidth > container.clientWidth) {
      const first = container.querySelector("li");
      const cell = player.closest("li");
      if (first && cell)
        container.scrollLeft = cell.offsetLeft - first.offsetLeft;
    }
  }

  function step(direction: number) {
    const container = strip.current;
    if (!container) return;
    const cells = Array.from(container.children) as HTMLElement[];
    const width = cells[1].offsetLeft - cells[0].offsetLeft;
    const current = Math.round(container.scrollLeft / width);
    const next = (current + direction + cells.length) % cells.length;
    activeVideo.current?.pause();
    container.scrollTo({ left: next * width });
  }

  return (
    <section id="reels" className={styles.reels} aria-labelledby="titulo-reels">
      <div className={styles.inner}>
        <h2 id="titulo-reels">
          3 Reels. Cerca de <span>1,8 milhão</span> de visualizações.
        </h2>
        <div className={styles.toolbar}>
          <span>
            <VolumeX size={16} aria-hidden /> Trechos sem áudio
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
              aria-label="Próximo Reel"
              onClick={() => step(1)}
            >
              <ChevronRight aria-hidden size={20} />
            </button>
          </div>
        </div>
        <div className={styles.film}>
          <ul className={styles.strip} ref={strip}>
            {reels.map((reel) => (
              <Preview key={reel.slug} reel={reel} onStart={onStart} />
            ))}
          </ul>
        </div>
        <p className={styles.note}>
          Visualizações no meu perfil em{" "}
          <time dateTime="2026-12-28">28/12/2026</time>. Valores arredondados.
          Os resultados variam.{" "}
          <span>Animações com IA inspiradas em @itskairolabs.</span>
        </p>
      </div>
    </section>
  );
}
