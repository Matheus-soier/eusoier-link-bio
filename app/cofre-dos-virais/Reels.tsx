"use client";

import { useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, VolumeX } from "lucide-react";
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
          <span>{reel.views} visualizações</span>
        </div>
      </div>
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

  function step(direction: number) {
    const container = strip.current;
    if (!container) return;
    const cells = Array.from(container.children) as HTMLElement[];
    const width = cells[1].offsetLeft - cells[0].offsetLeft;
    const current = Math.round(container.scrollLeft / width);
    const next = (current + direction + cells.length) % cells.length;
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
              <Preview key={reel.slug} reel={reel} />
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
