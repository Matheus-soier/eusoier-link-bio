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
import styles from "./reels.module.css";

const reels = [
  {
    slug: "cachorro",
    views: ["2,8 mi", "168 mil"],
    name: "Volta pra casa",
    scene:
      "Farofa olha das nuvens para o Soier e pede pra ser o cachorro dele de novo. Na segunda parte, Nina pergunta se a cachorrinha dela também pode voltar.",
    // A continuação começa após os 2.030 quadros da primeira parte, a 24 fps.
    partTwoAt: 2030 / 24,
  },
  {
    slug: "viagem",
    views: ["3,3 mi"],
    name: "Viagem das amigas",
    scene:
      "Jéssica se despede com a mala na mão. O Soier lê uma mensagem no tablet e muda de expressão. Depois, aparece dirigindo.",
  },
  {
    slug: "hoje",
    views: ["85,7 mil"],
    name: "Hoje não dá",
    scene:
      "O Soier responde ao convite dos amigos e chega de carro vermelho. A turma para pra olhar quando ele desce.",
  },
  {
    slug: "pneu",
    views: ["2 mi"],
    name: "O pneu furado",
    scene:
      "Jesus fura o pneu do carro. O Soier sai de casa comemorando e leva as mãos à cabeça quando vê a roda.",
  },
  {
    slug: "porta",
    views: ["585 mil"],
    name: "A porta",
    scene:
      "Jesus segura a maçaneta, chorando. O Soier bate no vidro do lado de fora do quarto de hospital.",
  },
  {
    slug: "festa",
    views: ["179 mil"],
    name: "Quem ficou",
    scene:
      "O Soier abre os braços na festa à beira da piscina. Um amigo o abraça e os dois comemoram com a turma.",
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
  const action = listening ? "Silenciar" : "Assistir com som";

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
            aria-label={inPartTwo ? "Voltar à parte 1" : "Ir para a parte 2"}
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
                {count} views
              </span>
            ))}
          </div>
        )}
        <div className={styles.caption}>
          <strong>{reel.name}</strong>
          {failed && (
            <span role="status">Falha ao carregar. Tente de novo.</span>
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
            {listening && loading ? "Carregando…" : action}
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
            <em>+10 milhões</em> de views
          </span>{" "}
          <span>em 24 horas.</span>{" "}
          <span>
            <em>+30 mil</em> seguidores.
          </span>
        </h2>
        <p className={styles.intro}>
          Esses são alguns dos vídeos. Feitos com IA, do jeito que eu te ensino
          no Cofre.
        </p>
        <div className={styles.toolbar}>
          <span>
            <Film size={16} aria-hidden /> Novelinhas completas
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
          Os resultados acima são do meu perfil. As views de cada Reel são
          acumuladas até 29/12/2026, conforme o Instagram.
        </p>
      </div>
    </section>
  );
}
