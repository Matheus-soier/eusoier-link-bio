import type { Metadata, Viewport } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  ArrowRight,
  Check,
  Star,
  Ticket,
  X,
  ChevronDown,
  Clapperboard,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { profile } from "@/lib/content";
import { Compare, Effects, Pay, Sample } from "./controls";
import { Fraunces } from "next/font/google";
import { ChallengeClock, Marquee, Deadline } from "./promotion";
import t from "./tickets.module.css";
import g from "./guarantee.module.css";
import Reels from "./Reels";
import CofreFooter, { Brand, root } from "./CofreFooter";
import { MetaPixel } from "./MetaPixel";
import Soundtrack from "./Soundtrack";
import s from "./cofre.module.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["900"],
  variable: "--ticket-display",
});
const url = profile.url + root;
const title = "Cofre dos Virais | Novelinhas 3D • Matheus Soier";
const description =
  "Aprenda com Matheus Soier a criar sua primeira novelinha 3D e seja o personagem dos seus próprios Reels. Planos a partir de R$ 9,90.";
const images = [
  {
    url: url + "/novelinha-3d.jpg",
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

const regularPrice = 29.9;
const offers = [
  {
    name: "Completo",
    value: regularPrice,
    href: "https://pay.hubla.com.br/BElbaDDHL3AdNpTBqTrA",
    desc: "Crie seu primeiro episódio e tenha ideias pra continuar a série.",
    items: [
      [
        "Tudo do Curso Básico",
        "com os arquivos editáveis e o treino de 30 segundos.",
      ],
      ["3 ideias de episódio", "pensadas pra sua história."],
      ["5 modelos de história", "pra variar os próximos episódios."],
      ["12 soluções", "pros problemas mais comuns nas suas cenas."],
      ["Controle de custos", "pra planejar quanto gastar em cada episódio."],
    ],
  },
  {
    name: "Básico",
    upgrade: {
      value: 19.9,
      regularPrice,
      href: "https://pay.hubla.com.br/CxQt4jurGzCiyxr7NGwK",
    },
    value: 9.9,
    href: "https://pay.hubla.com.br/jRSsTPjc4gmWpn5jtpBt",
    desc: "Faça sua primeira novelinha com um exemplo do começo ao fim.",
    items: [
      ["Guia interativo", "pra começar do zero e acompanhar seu progresso."],
      ["Material do personagem", "pra deixar a novelinha com a sua cara."],
      ["Arquivos editáveis", "pra adaptar à sua história."],
      ["O Despertador", "seu episódio de treino de 30 segundos."],
    ],
  },
];
const questions = [
  [
    "Preciso gravar meu rosto ou saber desenhar?",
    "Não. Você pode ser o personagem da sua novelinha sem aparecer na câmera e sem ter experiência com desenho.",
  ],
  [
    "O que eu recebo depois da compra?",
    "Assim que o pagamento for aprovado, você recebe acesso à área de membros. Lá você assiste à aula em vídeo e baixa o guia interativo e os arquivos editáveis do seu plano.",
  ],
  [
    "Posso usar o material em outras histórias?",
    "Pode. O Despertador é o episódio de treino. Depois, você pode adaptar os materiais do curso e publicar histórias suas.",
  ],
  [
    "Tem algum custo além do curso?",
    "Sim. Os créditos de geração de IA são pagos à parte nos dois planos. O valor varia conforme o uso. O curso tem pagamento único.",
  ],
  [
    "Qual plano faz mais sentido pra mim?",
    "Se você quer experimentar o formato com um episódio de 30 segundos, o Básico já inclui o treino inteiro. Se a ideia é publicar uma série, o Completo traz também ideias pra novos episódios, modelos de história, soluções pra problemas comuns e controle de custos.",
  ],
  [
    "Tem garantia de visualizações?",
    "Não. Esses números são dos meus Reels e eu já tinha público quando publiquei. O alcance de cada vídeo varia.",
  ],
];

function PlansLink({ children }: { children: React.ReactNode }) {
  return (
    <a href="#planos" className={s.go}>
      {children}
      <ArrowRight size={21} strokeWidth={2.6} aria-hidden />
    </a>
  );
}

function Guarantee() {
  return (
    <section
      id="garantia"
      className={[g.guarantee, display.variable].join(" ")}
      aria-labelledby="titulo-garantia"
    >
      <div className={g.badge} aria-hidden="true">
        <svg viewBox="0 0 200 200" className={g.ring}>
          <defs>
            <path
              id="anel-garantia"
              d="M 100,183 a 83,83 0 1,1 0,-166 a 83,83 0 1,1 0,166"
            />
          </defs>
          <text>
            <textPath
              href="#anel-garantia"
              textLength="504"
              lengthAdjust="spacing"
            >
              GARANTIA DO COFRE ✦ 7 DIAS ✦
            </textPath>
          </text>
        </svg>
        <div className={g.coin}>
          <span>7</span> DIAS
        </div>
      </div>
      <div>
        <h2 id="titulo-garantia">
          7 dias de garantia. <br />
          Drama, só na&nbsp;novelinha.
        </h2>
        <p>
          Se o curso não for pra você, peça o{" "}
          <a
            href="https://help.hub.la/hc/pt-br/como-solicitar-reembolso-na-hubla"
            target="_blank"
            rel="noopener noreferrer"
          >
            reembolso integral pela Hubla
          </a>
          . O prazo de 7 dias corridos começa no dia seguinte à sua primeira
          compra do Cofre.
        </p>
      </div>
    </section>
  );
}

export default function Cofre() {
  return (
    <ChallengeClock>
      <Landing />
    </ChallengeClock>
  );
}

function Landing() {
  // Só exibe o controle quando o build contém a trilha preparada em volume baixo.
  const music = root + "/trilha-baixa.m4a";
  const hasMusic = existsSync(join(process.cwd(), "public", music));
  return (
    <main className={s.cofre} id="inicio">
      <Effects />
      <header className={s.header}>
        <Marquee />
        <div className={s.width}>
          <Brand />
          <nav aria-label="Nesta página">
            <a href="#reels">Os Reels</a>
            <a href="#como">O curso</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          {hasMusic && <Soundtrack src={music} />}
          <Deadline compact />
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
              Sua história <br />
              pode virar uma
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
              Eu virei personagem dos meus próprios Reels. No Cofre, eu te
              ensino a criar o seu e estrelar uma história sem aparecer na
              câmera.
            </p>
            <div className={s.actions}>
              <PlansLink>Quero abrir o cofre</PlansLink>
              <Sample />
            </div>
            <div className={s.priceLine}>
              <ShieldCheck size={17} aria-hidden /> Planos a partir de{" "}
              <b>R$ 9,90</b> <span>·</span> Pagamento único
            </div>
            <div id="cofre-aviso" />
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
              O que ela sabia que ele ainda não sabia? Você descobre a resposta
              em “O Despertador”, o episódio de 30 segundos que vai criar no seu
              primeiro treino.
            </p>
            <a className={s.textLink} href="#guia">
              O que vem no Cofre <ChevronDown size={18} aria-hidden />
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
              alt="SOIER no estúdio com o personagem de O Despertador."
            />
          </div>
          <div>
            <p className={s.label}>
              <LockKeyhole size={16} aria-hidden /> Dentro do cofre
            </p>
            <h2>
              O que você vai <em>criar.</em>
            </h2>
            <ol>
              <li>
                <h3>Um personagem com a sua cara</h3>
                <p>
                  O boné azul e a corrente SOIER me entregam. Qual detalhe faria
                  seus amigos te reconhecerem de cara?
                </p>
              </li>
              <li>
                <h3>Um episódio pra praticar</h3>
                <p>
                  Ainda sem ideia pro primeiro vídeo? Você já começa com a
                  história do despertador, do início até o desfecho.
                </p>
              </li>
              <li>
                <h3>Histórias que só você viveu</h3>
                <p>
                  Sabe aquela viagem que deu tudo errado e hoje você conta dando
                  risada? Ela pode virar seu próximo Reel.
                </p>
              </li>
            </ol>
            <PlansLink>Escolher meu plano</PlansLink>
          </div>
        </div>
      </section>
      <section className={[s.plans, display.variable].join(" ")} id="planos">
        <div className={s.width}>
          <img
            className={s.seal}
            loading="lazy"
            width="196"
            height="180"
            src={root + "/marca.webp"}
            alt="Cofre dos Virais"
          />
          <h2 className={t.title}>
            Escolha seu <em>ingresso.</em>
          </h2>
          <p>
            Pagamento único. Aula em vídeo na área de membros, guia interativo e
            arquivos pra baixar.
          </p>

          <div className={t.tickets}>
            {offers.map(({ name, value, href, desc, items, upgrade }, i) => (
              <article key={name} className={i === 0 ? t.gold : t.silver}>
                <div className={t.top}>
                  <span>
                    <Ticket size={18} aria-hidden />{" "}
                    {i === 0 ? "Ingresso de ouro" : "Ingresso simples"}
                  </span>
                  {i === 0 ? (
                    <b>
                      <Star size={12} fill="currentColor" aria-hidden />{" "}
                      Recomendado
                    </b>
                  ) : (
                    <i aria-hidden>CDV · 3D</i>
                  )}
                </div>
                <div className={t.body}>
                  <h3>Curso {name}</h3>
                  <p>{desc}</p>
                  <div className={t.price}>
                    <span>R$</span>
                    {value.toFixed(2).replace(".", ",")}
                  </div>
                  <small>à vista · sem mensalidade</small>
                  <ul>
                    {items.map(([a, b]) => (
                      <li key={a}>
                        <Check size={18} strokeWidth="3" aria-hidden />
                        <span>
                          <strong>{a}</strong> {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {i === 1 ? (
                    <div className={t.excluded}>
                      <X size={17} aria-hidden />{" "}
                      <span>
                        As ideias de episódio, os 5 modelos, as 12 soluções e o
                        controle de custos são exclusivos do Completo.
                      </span>
                    </div>
                  ) : (
                    <div className={t.bonus}>
                      <Star size={18} fill="currentColor" aria-hidden />
                      <span>
                        <b>Só R$ 20 a mais</b> pra levar os 4 extras do
                        Completo.
                      </span>
                    </div>
                  )}
                </div>
                <div className={t.stub}>
                  <Pay
                    name={name}
                    value={value}
                    href={href}
                    upgrade={upgrade}
                  />
                  <div className={t.code} aria-hidden>
                    <i />
                    COFRE DOS VIRAIS · {i === 0 ? "OURO" : "SIMPLES"}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a className={s.notice} href="#garantia">
            <ShieldCheck size={16} aria-hidden /> 7 dias de garantia
          </a>
        </div>
      </section>
      <div className={s.width}>
        <Guarantee />
        <Deadline />
      </div>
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
      <CofreFooter />
      <MetaPixel />
    </main>
  );
}
