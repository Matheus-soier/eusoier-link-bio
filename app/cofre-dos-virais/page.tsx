import type { Metadata, Viewport } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clapperboard,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { profile } from "@/lib/content";
import { Compare, Effects, Pay, Sample } from "./controls";
import Reels from "./Reels";
import s from "./cofre.module.css";

const root = "/cofre-dos-virais";
const url = profile.url + root;
const title = "Cofre dos Virais | Novelinhas 3D com IA • Matheus Soier";
const description =
  "Transforme suas fotos em um personagem e crie sua primeira novelinha 3D com IA. Guia interativo, prompts editáveis e um episódio de treino.";
const images = [
  {
    url: url + "/social.jpg",
    width: 1200,
    height: 630,
    alt: "Matheus Soier no Cofre dos Virais",
  },
];
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  icons: { icon: root + "/soier.webp" },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    locale: "pt_BR",
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};
export const viewport: Viewport = { themeColor: "#070e1d" };

const starter = [
  "Guia interativo em sete etapas",
  "Ficha editável do seu personagem",
  "Modelo de prompt para cada cena",
  "O despertador · dois prompts de 15 segundos",
];
const studio = [
  "Tudo do plano Básico",
  "Diretor de Novelinha para ChatGPT ou Claude",
  "Cinco estruturas para criar novos roteiros",
  "Tabela para corrigir erros nas cenas",
  "Calculadora e planilha de custos",
];
const offers = [
  {
    name: "Completo",
    value: 29.9,
    href: "https://pay.hubla.com.br/BElbaDDHL3AdNpTBqTrA",
    items: studio,
    desc: "Por R$ 20 a mais, planeje também os próximos episódios.",
  },
  {
    name: "Básico",
    value: 9.9,
    href: "https://pay.hubla.com.br/jRSsTPjc4gmWpn5jtpBt",
    items: starter,
    desc: "Pra começar com uma história guiada.",
  },
];
const questions = [
  [
    "Preciso gravar meu rosto ou saber desenhar?",
    "Você usa fotos como referência. Quem aparece na história é o personagem. O guia mostra como descrever o rosto, a roupa e o cenário e como conferir se a IA manteve esses detalhes.",
  ],
  [
    "O que eu recebo depois da compra?",
    "A Hubla libera a área de membros após a confirmação do pagamento. Lá você baixa o kit do seu plano, descompacta o ZIP e abre o guia no navegador. É um material escrito e interativo, com arquivos editáveis. Não inclui videoaulas nem um vídeo pronto.",
  ],
  [
    "Quais ferramentas vou usar?",
    "Você pode planejar as cenas no ChatGPT ou no Claude. O guia usa o HappyWan como referência para gerar os clipes. Para juntar as partes e publicar, pode usar um editor como o CapCut ou o próprio Instagram.",
  ],
  [
    "Vou gastar com a geração dos vídeos?",
    "Sim. Os planos dão acesso ao material do Cofre. Os créditos de geração são pagos à parte ao serviço que você escolher. Confira a cotação do clipe antes de gerar e reserve uma margem para refazer cenas.",
  ],
  [
    "O que muda no Completo?",
    "No Básico você segue o exercício de 30 segundos. O Completo inclui também um prompt que entrevista você para montar o roteiro, cinco estruturas de história, uma tabela de consertos e ferramentas para calcular o gasto antes de gerar.",
  ],
  [
    "Tem garantia de visualizações?",
    "Ninguém pode garantir isso. Os números desta página são do meu perfil, que já tinha público. Você aprende como montar o vídeo, observar onde as pessoas saem e testar uma abertura diferente no próximo.",
  ],
];

function Brand() {
  return (
    <a
      className={s.brand}
      href="#inicio"
      aria-label="Cofre dos Virais, voltar ao topo"
    >
      <img src={root + "/soier.webp"} width="54" height="54" alt="" />
      <span>
        Cofre dos <strong>Virais</strong>
      </span>
    </a>
  );
}
function PlansLink({ children }: { children: React.ReactNode }) {
  return (
    <a href="#planos" className={s.go}>
      {children}
      <ArrowRight size={21} strokeWidth={2.6} aria-hidden />
    </a>
  );
}

export default function Cofre() {
  return (
    <main className={s.cofre} id="inicio">
      <Effects />
      <header className={s.header}>
        <div className={s.width}>
          <Brand />
          <nav aria-label="Nesta página">
            <a href="#reels">Os Reels</a>
            <a href="#como">Como funciona</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a className={s.jump} href="#planos">
            Ver planos <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </header>
      <section className={s.hero} aria-labelledby="promessa">
        <div className={s.scene}>
          <img
            src={root + "/heroi.webp"}
            alt="SOIER de boné azul abre o cofre iluminado, de onde sai uma fita de filme."
            width="1672"
            height="941"
            fetchPriority="high"
          />
          <div className={s.dust} aria-hidden>
            {Array.from({ length: 15 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 42 + ((i * 13) % 57) + "%",
                  top: 11 + ((i * 29) % 84) + "%",
                  animationDelay: -i * 0.78 + "s",
                }}
              />
            ))}
          </div>
        </div>
        <div className={s.width}>
          <div className={s.copy}>
            <p className={s.label}>
              <Clapperboard size={18} aria-hidden /> Por Matheus Soier
            </p>
            <h1 id="promessa">
              Transforme sua <br />
              foto em uma
              <br />
              <em>
                novelinha 3D.
                <svg viewBox="0 0 400 25" fill="none" aria-hidden>
                  <path
                    d="M4 18Q154 -3 392 11Q333 11 276 19"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </em>
            </h1>
            <p className={s.intro}>
              Eu virei personagem dos meus próprios Reels. Agora vou te mostrar
              como criar o seu com IA e contar uma história sem gravar um
              segundo.
            </p>
            <div className={s.actions}>
              <PlansLink>Quero abrir o cofre</PlansLink>
              <Sample />
            </div>
            <div className={s.priceLine}>
              <ShieldCheck size={17} aria-hidden /> Planos a partir de{" "}
              <b>R$ 9,90</b> <span>·</span> Pagamento único
            </div>
          </div>
        </div>
      </section>
      <Reels />
      <section className={s.demo} id="como">
        <div className={s.width} data-enter="">
          <div>
            <p className={s.label}>
              <Clapperboard size={18} aria-hidden /> Episódio de treino
            </p>
            <h2>
              Por que a mãe desligou <em>o despertador?</em>
            </h2>
            <p>
              Ela entra no quarto de madrugada, desliga o alarme do filho e pede
              desculpa. Quando ele acorda, já são dez da manhã.
            </p>
            <p>
              Você já quer saber o motivo. É assim que eu abro uma história. No
              seu primeiro treino, você vai montar essa cena e revelar a
              resposta em dois clipes de 15 segundos.
            </p>
            <a className={s.textLink} href="#guia">
              Ver o passo a passo <ChevronDown size={18} aria-hidden />
            </a>
          </div>
          <Compare />
        </div>
      </section>
      <section className={s.inside} id="guia">
        <div className={s.width} data-enter="">
          <div className={s.poster}>
            <img
              src={root + "/diretor.webp"}
              loading="lazy"
              width={1122}
              height={1402}
              alt="SOIER desenha o plano do despertador no estúdio."
            />
          </div>
          <div>
            <p className={s.label}>
              <LockKeyhole size={16} aria-hidden /> Dentro do cofre
            </p>
            <h2>
              Da sua foto até <em>o primeiro Reel.</em>
            </h2>
            <ol>
              <li>
                <h3>Monte seu personagem</h3>
                <p>
                  Escolha as fotos e preencha a ficha. No meu caso, confira os
                  cachos, o bordado no boné e a corrente com meu nome.
                </p>
              </li>
              <li>
                <h3>Dirija uma cena por vez</h3>
                <p>
                  Copie o prompt, troque os detalhes e confira o enquadramento.
                  Se o relógio mudar de mão sozinho, você já sabe onde corrigir.
                </p>
              </li>
              <li>
                <h3>Junte as partes e publique</h3>
                <p>
                  Encontre o corte entre os clipes, ajuste o som e veja em que
                  segundo as pessoas saem do seu Reel.
                </p>
              </li>
            </ol>
            <PlansLink>Escolher meu plano</PlansLink>
          </div>
        </div>
      </section>
      <section className={s.plans} id="planos">
        <div className={s.width}>
          <img
            className={s.seal}
            loading="lazy"
            width="196"
            height="180"
            src={root + "/marca.webp"}
            alt="Cofre dos Virais"
          />
          <h2>
            Escolha o seu <em>plano.</em>
          </h2>
          <p>
            Curso em texto com guia interativo e arquivos para baixar. Pague uma
            vez.
          </p>
          <div className={s.tickets}>
            {offers.map(({ name, value, href, desc, items }, i) => (
              <article key={name} className={i === 0 ? s.featured : s.standard}>
                <div className={s.planName}>
                  <h3>Curso {name}</h3>
                  {i === 0 && <span>Recomendado</span>}
                </div>
                <p>{desc}</p>
                <div className={s.amount}>
                  <span>R$</span>
                  {value.toFixed(2).replace(".", ",")}
                  <small>à vista</small>
                </div>
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <Check size={17} strokeWidth="3" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <Pay href={href} name={name} value={value} />
              </article>
            ))}
          </div>
          <div className={s.notice}>
            <LockKeyhole size={15} aria-hidden /> Compra pela Hubla{" "}
            <span>·</span> Créditos de geração de IA à parte.
          </div>
        </div>
      </section>
      <section className={s.faq} id="duvidas">
        <div className={s.width}>
          <h2>
            Ficou alguma <em>dúvida?</em>
          </h2>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={19} aria-hidden />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <footer className={s.footer}>
        <div className={s.width}>
          <Brand />
          <span>© 2026 Matheus Soier</span>
          <a
            href="https://www.instagram.com/eusoier/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @eusoier <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </footer>
    </main>
  );
}
