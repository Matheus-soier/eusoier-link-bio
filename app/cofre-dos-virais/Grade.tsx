"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Film,
  Sparkle,
  Star,
} from "lucide-react";
import layout from "./cofre.module.css";
import intro from "./grade.module.css";
import s from "./moduleCovers.module.css";

const modules = [
  {
    title: "Comece por aqui",
    outcome: "Separe os materiais e planeje seu primeiro episódio.",
    lessons: ["Como usar o Cofre", "Quanto custa criar uma novelinha"],
  },
  {
    title: "Criar a história",
    outcome:
      "Transforme uma lembrança sua em uma história com diálogos e uma virada.",
    lessons: ["O roteiro e o final da história", "Planos e falas"],
  },
  {
    title: "Criar o personagem",
    outcome: "Crie um personagem que seus amigos reconheçam de cara.",
    lessons: ["Sua foto vira desenho", "O personagem, a mãe e o quarto"],
  },
  {
    title: "A animação em 3D",
    outcome: "Dê movimento às cenas e corrija o que saiu errado.",
    lessons: [
      "O primeiro teste",
      "Os detalhes da cena",
      "Como revisar e corrigir a animação",
      "A continuação e os erros mais comuns",
    ],
  },
  {
    title: "Montar e postar",
    outcome:
      "Junte as cenas, escolha a música e publique sua primeira novelinha.",
    lessons: ["Montar o episódio", "A música da cena", "Postar o episódio"],
  },
  {
    title: "Histórias que seguram",
    outcome:
      "Use 5 modelos de história pra prender a atenção desde os primeiros segundos.",
    lessons: [
      "Referências que já funcionaram",
      "Um vídeo segundo a segundo",
      "Os 5 modelos de história",
      "Os três primeiros segundos",
      "Piada curta ou drama",
    ],
  },
  {
    title: "Testar e analisar",
    outcome:
      "Analise 5 vídeos meus e aprenda a usar os números pra decidir o que mudar no próximo.",
    lessons: [
      "Testar com quem ainda não te segue",
      "Ler os números e decidir",
      "A análise dos cinco vídeos",
    ],
  },
  {
    title: "Produzir mais rápido",
    outcome:
      "Use o kit de produção pra economizar tempo nas tarefas que se repetem.",
    lessons: ["Como preparar o kit", "Um episódio com o kit de produção"],
  },
  {
    title: "Ganhar Dinheiro",
    outcome:
      "Aprenda a oferecer uma novelinha a um negócio local, definir o preço e combinar a entrega.",
    lessons: ["Vender o serviço", "Outros caminhos e o seu plano"],
  },
  {
    title: "Seja um afiliado",
    outcome:
      "Aprenda a divulgar o Cofre com seu link de afiliado. Você recebe um kit de artes e mensagens pra começar.",
    lessons: [
      "Seu link de afiliado",
      "Seu primeiro vídeo de indicação",
      "Kit de divulgação",
    ],
  },
];

function Cover({ number }: { number: number }) {
  // A quarta capa usa a ilustração da Hubla com o título público da LP.
  if (number === 4) {
    return (
      <span className={s.art} aria-hidden>
        <img
          src="/cofre-dos-virais/diretor.webp"
          alt=""
          width={990}
          height={1237}
          loading="lazy"
          decoding="async"
        />
        <span className={s.four}>
          <small>
            <Sparkle fill="currentColor" /> Módulo 04{" "}
            <Sparkle fill="currentColor" />
          </small>
          <b>A animação</b>
          <b>em 3D</b>
        </span>
      </span>
    );
  }
  return (
    <span className={s.art}>
      <img
        src={`/cofre-dos-virais/modulos/${String(number).padStart(2, "0")}.webp`}
        alt=""
        width={480}
        height={768}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

function Lessons({ number }: { number: number }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = panel.current;
    if (node && node.getBoundingClientRect().bottom > window.innerHeight - 28) {
      node.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [number]);
  const item = modules[number - 1];
  return (
    <div
      ref={panel}
      className={s.lessons}
      id={`aulas-${number}`}
      role="region"
      aria-label={`Aulas de ${item.title}`}
    >
      <div>
        <h4>
          <span>{String(number).padStart(2, "0")}</span> {item.title}
        </h4>
        <p>{item.outcome}</p>
      </div>
      <ol>
        {item.lessons.map((lesson, i) => (
          <li key={lesson}>
            <span>
              {number}.{i + 1}
            </span>
            {lesson}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Shelf({
  title,
  numbers,
  extra = false,
}: {
  title: string;
  numbers: number[];
  extra?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const count = numbers.reduce(
    (total, n) => total + modules[n - 1].lessons.length,
    0,
  );

  function step(direction: 1 | -1) {
    const node = track.current;
    if (!node) return;
    const { scrollLeft, scrollWidth, clientWidth } = node;
    const end = scrollWidth - clientWidth;
    const first = node.firstElementChild as HTMLElement;
    const stops = Array.from(node.children, (child) =>
      Math.min((child as HTMLElement).offsetLeft - first.offsetLeft, end),
    );
    const left =
      direction === 1
        ? (stops.find((x) => x > scrollLeft + 1) ?? 0)
        : (stops.reverse().find((x) => x < scrollLeft - 1) ?? end);
    node.scrollTo({ left });
    setOpen(null);
  }

  function card(n: number) {
    const module = modules[n - 1];
    const expanded = open === n;
    return (
      <button
        key={n}
        type="button"
        className={s.card}
        data-module={n}
        aria-expanded={expanded}
        aria-controls={expanded ? `aulas-${n}` : undefined}
        aria-label={`Módulo ${n}, ${module.title}, ${module.lessons.length} aulas${n === 10 ? " em texto" : ""}`}
        onClick={(event) => {
          if (!expanded && n !== 10) {
            const strip = track.current;
            const target = event.currentTarget;
            if (strip && strip.scrollWidth > strip.clientWidth) {
              const left = target.offsetLeft - strip.scrollLeft;
              if (left < 0 || left + target.clientWidth > strip.clientWidth) {
                const first = strip.firstElementChild as HTMLElement;
                strip.scrollTo({ left: target.offsetLeft - first.offsetLeft });
              }
            }
          }
          setOpen(expanded ? null : n);
        }}
      >
        <Cover number={n} />
        <span className={s.action}>
          {n === 10 && <strong>Seja um afiliado</strong>}
          <span>
            {module.lessons.length} aulas{n === 10 && " em texto"}
          </span>
          <ChevronDown size={17} strokeWidth={2} aria-hidden />
        </span>
      </button>
    );
  }

  return (
    <div className={s.shelf}>
      <div className={s.head}>
        <h3>
          {title}
          <span>
            {extra && "+"}
            {count} aulas
          </span>
        </h3>
        <div className={s.arrows}>
          <button
            type="button"
            aria-label={`Módulo anterior — ${title}`}
            onClick={() => step(-1)}
          >
            <ChevronLeft size={18} aria-hidden />
          </button>
          <button
            type="button"
            aria-label={`Próximo módulo — ${title}`}
            onClick={() => step(1)}
          >
            <ChevronRight size={18} aria-hidden />
          </button>
        </div>
      </div>
      <div className={s.rail} ref={track}>
        {numbers.map(card)}
      </div>
      {open && open !== 10 && <Lessons number={open} />}
      {extra && (
        <>
          <div className={s.materials}>
            <Star size={17} fill="currentColor" aria-hidden />
            <p>
              <strong>Ganhar Dinheiro</strong> inclui mensagens prontas, modelo
              de acordo e plano de 30 dias.
            </p>
          </div>
          <div className={s.bonus}>
            <h3>Extra nos dois planos</h3>
            {card(10)}
          </div>
          {open === 10 && <Lessons number={10} />}
        </>
      )}
    </div>
  );
}

export default function Grade() {
  return (
    <section className={intro.grade} id="grade" aria-labelledby="titulo-grade">
      <div className={s.container}>
        <div className={intro.intro}>
          <p className={layout.label}>
            <Film size={18} aria-hidden /> Por dentro do Cofre
          </p>
          <h2 id="titulo-grade">
            25 aulas em <em>9 módulos.</em>
          </h2>
          <p>Toque em uma capa pra ver as aulas.</p>
        </div>
        <Shelf title="Básico e Completo" numbers={[1, 2, 3, 4, 5]} />
        <Shelf title="Só no Completo" numbers={[6, 7, 8, 9]} extra />
      </div>
    </section>
  );
}
