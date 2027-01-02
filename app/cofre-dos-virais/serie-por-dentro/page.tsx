import type { Metadata, Viewport } from "next";
import { Check, FileText, MailCheck, Play, ShieldCheck } from "lucide-react";
import { DM_Serif_Display } from "next/font/google";
import CofreFooter, { Wordmark } from "../CofreFooter";
import { MetaPixel } from "../MetaPixel";
import base from "../cofre.module.css";
import ui from "../cinema.module.css";
import { Bar, Buy, Presentation, Sketch } from "./parts";
import {
  beats,
  files,
  media,
  members,
  modules,
  parts,
  price,
  questions,
  refund,
} from "./content";
import s from "./serie.module.css";

const editorial = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--editorial",
});

// Página de pós-compra: só chega aqui quem acabou de comprar o Cofre.
export const metadata: Metadata = {
  title: "A Série por Dentro | Cofre dos Virais",
  description:
    "15 aulas animadas: a série do cachorro cena por cena e uma história montada do zero.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#0d0d0f" };

const length = beats[beats.length - 1].to;
let number = 0;
const grade = modules.map((module, i) => ({
  ...module,
  cover: `${media}/modulo-${i + 1}.webp`,
  lessons: module.lessons.map(([title, time]) => ({
    title,
    time,
    number: ++number,
  })),
}));

function Decline() {
  return (
    <a className={s.decline} href={members}>
      Agora não. Quero ir pro Cofre
    </a>
  );
}

function Terms() {
  return (
    <p className={s.terms}>
      <ShieldCheck size={17} aria-hidden /> Pagamento único. 7 dias de garantia.
    </p>
  );
}

export default function SeriePorDentro() {
  return (
    <main
      id="inicio"
      className={[base.cofre, ui.page, s.page, editorial.variable].join(" ")}
    >
      {process.env.COFRE_LOCAL !== "1" && (
        <MetaPixel
          value={price}
          name="A Série por Dentro"
          id="a-serie-por-dentro"
        />
      )}
      <p className={s.confirmed}>
        <MailCheck size={18} aria-hidden />
        <span>
          <strong>Compra aprovada.</strong> O acesso ao Cofre vai pro seu{" "}
          <b>e-mail.</b>
        </span>
      </p>

      <section className={s.hero}>
        <div className={s.bound}>
          <div className={s.lead}>
            <Wordmark />
            <h1>
              Veja por dentro a série que fez <em>10 milhões de views</em>
            </h1>
            <p>
              Em 15 aulas animadas, eu abro as três partes do cachorro e monto
              uma história do zero com você.
            </p>
          </div>
          <Presentation />
          <div className={s.action}>
            <Buy>Quero a série por R$ 97</Buy>
            <Terms />
            <Decline />
          </div>
        </div>
      </section>

      <section className={s.proof} aria-label="Views das três partes">
        <ol className={s.bound}>
          {parts.map(({ views, title }, i) => (
            <li key={title}>
              <img
                src={`${media}/capa-${i + 1}.webp`}
                width={540}
                height={960}
                alt={`Capa da parte ${i + 1}: ${title}`}
              />
              <p>
                <strong>{views}</strong> views
              </p>
            </li>
          ))}
        </ol>
        <small>@eusoier no Instagram, 2 de janeiro de 2027</small>
      </section>

      <section className={s.map}>
        <div className={s.bound}>
          <h2>
            “Parceiros?” aparece <em>duas vezes</em>
          </h2>
          <p>
            É assim que a aula 2 abre a parte 1. Você vê o que cada bloco faz
            com quem assiste e depois preenche o mesmo mapa com a sua história.
          </p>
        </div>
        <ol
          className={s.beats}
          tabIndex={0}
          aria-label="Os cinco blocos da parte 1"
        >
          {beats.map(({ name, from, to, at, text, alt }, i) => (
            <li
              key={name}
              style={
                {
                  "--from": (from / length) * 100 + "%",
                  "--size": ((to - from) / length) * 100 + "%",
                } as React.CSSProperties
              }
            >
              <div>
                <img
                  src={`${media}/cena-${i + 1}.webp`}
                  width={576}
                  height={1024}
                  loading="lazy"
                  alt={alt}
                />
                <time>{at}</time>
                <i aria-hidden />
              </div>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.zero}>
        <div className={s.bound}>
          <Sketch />
          <div>
            <h2>
              Depois a gente faz uma <em>do zero</em>
            </h2>
            <p>
              É a história da vó que foge do céu pra levar o casaco do neto. A
              parte 1 passou de 3 milhões de views, e você acompanha desde a
              primeira frase.
            </p>
            <dl>
              <div>
                <dt>A frase</dt>
                <dd>“Todo mundo quer descansar. A vó quer cuidar do neto.”</dd>
              </div>
              <div>
                <dt>O pedido</dt>
                <dd className={s.prompt}>
                  PLANO 1 [0,0 a 2,3 s] A VÓ ZEFA foge do céu: a VASSOURA
                  levantada na mão como uma bandeira, três passadas enormes, o
                  corpo todo jogado para a frente…
                </dd>
              </div>
              <div>
                <dt>A cena</dt>
                <dd>Arrasta o rascunho pra ver como ela ficou.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className={s.grade}>
        <div className={s.bound}>
          <h2>
            15 aulas curtas, <em>em três módulos</em>
          </h2>
          <ol>
            {grade.map(({ title, text, cover, lessons }) => (
              <li key={title}>
                <img
                  src={cover}
                  width={560}
                  height={896}
                  loading="lazy"
                  alt=""
                />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ol>
                    {lessons.map((lesson) => (
                      <li key={lesson.number}>
                        <b>{lesson.number}</b>
                        <span>{lesson.title}</span>
                        <time>
                          <Play size={11} fill="currentColor" aria-hidden />
                          {lesson.time}
                        </time>
                      </li>
                    ))}
                  </ol>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.files}>
        <div className={s.bound}>
          <h2>
            Você também leva <em>os arquivos</em>
          </h2>
          <ul>
            {files.map(([title, text]) => (
              <li key={title}>
                <FileText size={22} strokeWidth={1.8} aria-hidden />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.offer}>
        <div className={s.bound}>
          <img
            src={media + "/capa-vo.webp"}
            width={540}
            height={960}
            loading="lazy"
            alt="Capa da história da vó: Minha vó fugiu do céu!"
          />
          <div>
            <h2>A Série por Dentro</h2>
            <ul>
              <li>
                <Check size={20} strokeWidth={3} aria-hidden /> As três partes
                do cachorro, cena por cena
              </li>
              <li>
                <Check size={20} strokeWidth={3} aria-hidden /> Uma história
                inteira montada do zero
              </li>
              <li>
                <Check size={20} strokeWidth={3} aria-hidden /> Mapas, roteiro,
                13 pedidos e a ficha da sua série
              </li>
            </ul>
            <p className={s.price}>
              <span>R$</span>97
            </p>
            <Buy>Quero a série por dentro</Buy>
            <p className={s.terms}>
              <ShieldCheck size={17} aria-hidden />
              <span>
                Não gostou? Você tem 7 dias pra{" "}
                <a href={refund} target="_blank" rel="noopener noreferrer">
                  pedir o dinheiro de volta
                </a>
                .
              </span>
            </p>
            <Decline />
          </div>
        </div>
      </section>

      <section className={s.faq}>
        <div className={s.bound}>
          <h2>
            Antes de <em>decidir</em>
          </h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CofreFooter />
      <Bar />
    </main>
  );
}
