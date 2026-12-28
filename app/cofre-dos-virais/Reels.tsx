"use client";

import { useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, VolumeX } from "lucide-react";
import styles from "./reels.module.css";

const reels = [
  {
    slug: "viagem",
    name: "Viagem das amigas",
    post: "https://www.instagram.com/reel/DheDr9eAHkZ/",
    scene:
      "Jéssica se despede com a mala na mão. O Soier lê uma mensagem no tablet e muda de expressão. Depois, aparece dirigindo.",
  },
  {
    slug: "hoje",
    name: "Hoje não dá",
    post: "https://www.instagram.com/reel/DhedJwhAEWU/",
    scene:
      "O Soier responde ao convite dos amigos e chega de carro vermelho. A turma para pra olhar quando ele desce.",
  },
  {
    slug: "pneu",
    name: "O pneu furado",
    post: "https://www.instagram.com/eusoier/reel/DhbmulSg2Kh/",
    scene:
      "Jesus fura o pneu do carro. O Soier sai de casa comemorando e leva as mãos à cabeça quando vê a roda.",
  },
  {
    slug: "porta",
    name: "A porta",
    post: "https://www.instagram.com/eusoier/reel/DhbuMRoAo6j/",
    scene:
      "Jesus segura a maçaneta, chorando. O Soier bate no vidro do lado de fora do quarto de hospital.",
  },
  {
    slug: "festa",
    name: "Quem ficou",
    post: "https://www.instagram.com/eusoier/reel/Dhb1sFDgLOY/",
    scene:
      "O Soier abre os braços na festa à beira da piscina. Um amigo o abraça e os dois comemoram com a turma.",
  },
];

function Preview({ reel }: { reel: (typeof reels)[number] }) {
  const source = `/cofre-dos-virais/${reel.slug}`;

  return (
    <li className={styles.cell}>
      <div className={styles.screen}>
        <video
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          width={540}
          height={960}
          poster={`${source}.webp`}
          aria-label={reel.scene}
        >
          <source
            src={`${source}.mp4`}
            type="video/mp4"
            media="(prefers-reduced-motion: no-preference)"
          />
        </video>
        <div className={styles.caption}>
          <strong>{reel.name}</strong>
        </div>
      </div>
      <a
        href={reel.post}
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

  function step(direction: -1 | 1) {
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
          <span>+10 milhões</span> de views em 24h.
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
              <Preview key={reel.slug} reel={reel} />
            ))}
          </ul>
        </div>
        <p className={styles.note}>
          Essas são algumas das minhas novelinhas. Os resultados variam.
          <span>
            Animações com IA inspiradas em @itskairolabs e @linkinactionig.
          </span>
        </p>
      </div>
    </section>
  );
}
