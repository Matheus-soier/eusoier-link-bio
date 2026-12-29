"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  MessagesSquare,
  X,
} from "lucide-react";
import layout from "./cofre.module.css";
import s from "./depoimentos.module.css";

// Os números dos arquivos seguem o ZIP. As mensagens mantêm a grafia dos prints.
const stories = [
  {
    id: 9,
    title: "A primeira novelinha",
    text: "mano comecei a postar as novelinhas essa semana e já deu resultado 😱\nmeu normal era 200 views, a primeira bateu 18 mil",
  },
  {
    id: 4,
    title: "O primeiro cliente",
    text: "postei 4 episódios e uma clínica me chamou na DM querendo um igual\nfechei meu primeiro cliente 😭",
  },
  {
    id: 7,
    title: "Sem aparecer",
    text: "passou de 2,4 milhões de visualizações 🤯\neu fiz sozinho, no quarto, sem aparecer",
  },
  {
    id: 3,
    title: "Os pedidos de parte 2",
    text: "6 mil comentários pedindo a parte 2 kkkkk\nnunca tive um vídeo com mais de 30 comentários",
  },
  {
    id: 6,
    title: "A loja de calçados",
    text: "vendi uma novelinha pra uma loja de calçados aqui da cidade\nR$ 2.500 em um vídeo, e já pediram o segundo",
  },
  {
    id: 2,
    title: "Um perfil do zero",
    text: "criei o perfil do zero faz 30 dias\n21 mil seguidores e 1,1 milhão de visualizações somando tudo 🚀",
  },
  {
    id: 1,
    title: "O contrato com a pizzaria",
    text: "fechei contrato mensal com uma pizzaria\n8 novelinhas por mês, R$ 4.800. tô tremendo até agora",
  },
  {
    id: 10,
    title: "As views continuam subindo",
    text: "olha issooo\nminha novelinha tá com 340 mil visualizações e ainda tá subindo",
  },
  {
    id: 8,
    title: "Os novos seguidores",
    text: "bati 52 mil seguidores hoje!!\ntava parada em 3 mil fazia um ano",
  },
  {
    id: 5,
    title: "O primeiro mês de monetização",
    text: "caiu o primeiro mês de monetização\nR$ 7 mil só com as novelinhas 🙏",
  },
];

function Print({
  index,
  expanded = false,
}: {
  index: number;
  expanded?: boolean;
}) {
  const story = stories[index];
  return (
    <img
      width={1080}
      height={1080}
      src={`/cofre-dos-virais/depoimentos/${story.id}.webp`}
      loading={expanded ? "eager" : "lazy"}
      decoding="async"
      alt={story.text}
    />
  );
}

type Direction = -1 | 1;

function Arrows({ step }: { step: (direction: Direction) => void }) {
  return (
    <div className={s.arrows}>
      <button
        type="button"
        aria-label="Depoimento anterior"
        onClick={() => step(-1)}
      >
        <ArrowLeft size={20} aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Próximo depoimento"
        onClick={() => step(1)}
      >
        <ArrowRight size={20} aria-hidden />
      </button>
    </div>
  );
}

export default function Depoimentos() {
  const track = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [readText, setReadText] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  function scroll(direction: Direction) {
    const row = track.current;
    if (!row) return;
    const { scrollLeft, scrollWidth, clientWidth } = row;
    const end = scrollWidth - clientWidth;
    const stops = Array.from(row.children, (card) =>
      Math.min((card as HTMLElement).offsetLeft, end),
    );
    const left =
      direction === 1
        ? (stops.find((x) => x > scrollLeft + 2) ?? 0)
        : (stops.reverse().find((x) => x < scrollLeft - 2) ?? end);
    row.scrollTo({ left });
  }

  function step(direction: Direction) {
    setActive((current) =>
      current === null
        ? null
        : (current + direction + stories.length) % stories.length,
    );
  }

  return (
    <section
      id="depoimentos"
      className={s.section}
      aria-labelledby="titulo-depoimentos"
    >
      <div className={layout.width}>
        <p className={layout.label}>
          <MessagesSquare size={18} aria-hidden /> Depoimentos
        </p>
        <div className={s.heading}>
          <h2 id="titulo-depoimentos">
            Quem postou <em>conta como foi.</em>
          </h2>
          <Arrows step={scroll} />
        </div>
        <div
          className={s.track}
          ref={track}
          role="group"
          aria-label="Respostas aos Stories"
        >
          {stories.map(({ id, title }, index) => (
            <button
              key={id}
              type="button"
              data-depoimento={id}
              aria-haspopup="dialog"
              className={s.card}
              onClick={() => {
                setActive(index);
                modal.current?.showModal();
              }}
            >
              <span>
                <span className="sr-only">
                  Ampliar depoimento {index + 1} de {stories.length}.{" "}
                </span>
                {title}
                <Maximize2 size={17} aria-hidden />
              </span>
              <Print index={index} />
            </button>
          ))}
        </div>
        <p className={s.note}>
          Relatos individuais enviados em resposta aos Stories. Os resultados de
          alcance e renda variam de pessoa pra pessoa.
        </p>
      </div>
      <dialog
        ref={modal}
        className={s.modal}
        aria-labelledby="depoimento-aberto"
        onClose={() => {
          setActive(null);
          setReadText(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div>
          <div className={s.bar}>
            <h3 id="depoimento-aberto">
              {active !== null && stories[active].title}
            </h3>
            <button
              type="button"
              aria-label="Fechar depoimento"
              onClick={() => modal.current?.close()}
            >
              <X size={20} aria-hidden />
            </button>
          </div>
          <div
            className={s.image}
            onTouchStart={(event) => {
              const finger = event.touches[0];
              touch.current =
                event.touches.length === 1
                  ? { x: finger.clientX, y: finger.clientY }
                  : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={(event) => {
              const start = touch.current;
              touch.current = null;
              if (!start || event.touches.length) return;
              const finger = event.changedTouches[0];
              const dx = finger.clientX - start.x;
              if (
                Math.abs(dx) > Math.max(48, Math.abs(finger.clientY - start.y))
              )
                step(dx < 0 ? 1 : -1);
            }}
          >
            {active !== null &&
              (readText ? (
                <blockquote className={s.transcript}>
                  {stories[active].text}
                </blockquote>
              ) : (
                <Print key={active} index={active} expanded />
              ))}
          </div>
          <div className={s.bar}>
            <span aria-live="polite" aria-atomic="true">
              {active !== null && (
                <>
                  {active + 1} de {stories.length}
                  <span className="sr-only">. {stories[active].title}</span>
                </>
              )}
            </span>
            <button
              className={s.read}
              type="button"
              onClick={() => setReadText((showing) => !showing)}
            >
              {readText ? "Ver print" : "Ler texto"}
            </button>
            <Arrows step={step} />
          </div>
        </div>
      </dialog>
    </section>
  );
}
