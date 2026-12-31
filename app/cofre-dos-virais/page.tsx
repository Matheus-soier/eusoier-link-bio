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
  BookOpen,
  UserRound,
  Send,
  ShieldCheck,
} from "lucide-react";
import { profile } from "@/lib/content";
import { Compare, Demo, Effects, Pay } from "./controls";
import { DM_Serif_Display, Fraunces } from "next/font/google";
import Hero from "./Hero";
import ui from "./cinema.module.css";
import t from "./tickets.module.css";
import g from "./guarantee.module.css";
import Reels from "./Reels";
import Grade from "./Grade";
import CofreFooter, { root } from "./CofreFooter";
import { MetaPixel } from "./MetaPixel";
import Soundtrack from "./Soundtrack";
import s from "./cofre.module.css";

const editorial = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--editorial",
});
const display = Fraunces({
  subsets: ["latin"],
  weight: ["900"],
  variable: "--ticket-display",
});
const url = profile.url + root;
const title =
  "Cofre dos Virais | Ganhe dinheiro com novelinhas 3D feitas com IA";
const description =
  "Aprenda com Matheus Soier a criar e postar novelinhas 3D com IA, sem aparecer e sem saber desenhar. Veja 3 caminhos pra transformar suas histórias em renda.";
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
export const viewport: Viewport = { themeColor: "#0c0c0e" };

const regularPrice = 29.9;
const offers = [
  {
    name: "Completo",
    value: regularPrice,
    href: "https://pay.hubla.com.br/BElbaDDHL3AdNpTBqTrA",
    desc: "Aprenda a criar, postar e monetizar suas novelinhas.",
    items: [
      ["25 videoaulas", "em 9 módulos, com tudo do Básico."],
      ["Módulo Ganhar Dinheiro", "com um plano de ação de 30 dias."],
      ["Mensagens prontas", "pra falar com clientes e marcas."],
      ["5 modelos de história", "pra criar novos episódios."],
      ["Análise de cinco vídeos meus", "pra entender o que prende a atenção."],
      ["Kit de produção", "pra agilizar os próximos vídeos."],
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
    desc: "Aprenda a criar e postar sua primeira novelinha.",
    items: [
      ["13 videoaulas", "em 5 módulos, da ideia à publicação."],
      ["O Despertador", "com a história pronta pra você treinar."],
      ["Seu personagem 3D", "a partir das suas fotos."],
    ],
  },
];

const incomeIdeas = [
  [
    "Monetize suas views",
    "Algumas plataformas pagam pelas visualizações dos seus vídeos. Comece conferindo no painel de monetização se o seu perfil atende às regras de cada uma.",
  ],
  [
    "Cresça e venda",
    "Mostre seu produto dentro de uma história e convide quem assistiu a conhecer a oferta no link da bio. Se preferir, vire afiliado e indique o próprio Cofre.",
  ],
  [
    "Preste serviços",
    "Produza novelinhas pra pessoas e empresas e cobre por vídeo. Pra começar, crie uma cena de 10 segundos com um personagem fictício e ofereça a história completa a um negócio do seu bairro.",
  ],
];

const steps = [
  { title: "Escolha a história", icon: BookOpen },
  { title: "Vire personagem", icon: UserRound },
  { title: "Dê vida", icon: Clapperboard },
  { title: "Poste.", icon: Send },
];

const questions = [
  [
    "Preciso aparecer ou saber desenhar?",
    "Não. Você pode virar personagem da sua novelinha sem aparecer na câmera e sem ter experiência com desenho.",
  ],
  [
    "Nunca mexi com IA. Consigo acompanhar?",
    "Sim. As aulas começam do zero. Você já tem uma história pronta pra treinar, O Despertador, e pode seguir o passo a passo até postar seu primeiro vídeo.",
  ],
  [
    "Preciso de um computador potente?",
    "Não. A geração é online e dá pra montar e postar o vídeo pelo celular. O kit opcional pra produzir mais rápido no Completo usa computador e pode exigir uma assinatura à parte.",
  ],
  [
    "Quanto gasto de créditos por vídeo?",
    "Pra criar a novelinha O Despertador, de 31 segundos, usei 204 créditos. Nos planos regulares que consultei, isso equivale a cerca de R$ 14 a R$ 16 em créditos. É a parcela usada do plano, que você contrata à parte. O custo muda com a duração, a resolução e as cenas que você refizer.",
  ],
  [
    "Em quanto tempo começo a ver resultados?",
    "Em menos de uma hora de aula você aprende a criar e postar sua primeira novelinha. Pra produzir o vídeo, reserve algumas horas. Não existe prazo garantido pra ganhar seguidores, ter views ou fechar a primeira venda.",
  ],
  [
    "Posso vender vídeos para clientes usando o que aprendi?",
    "Sim. Você pode cobrar por histórias originais. Combine com o cliente onde o vídeo vai circular e use imagens, vozes e músicas autorizadas pra uso comercial. Os materiais do curso são pra seu uso e não podem ser revendidos.",
  ],
  [
    "Posso me tornar afiliado do Cofre dos Virais?",
    "Sim. Alunos do Básico e do Completo podem clicar em “Afiliar-se” no topo da área de membros e pegar o link de divulgação. A comissão é de 40% sobre as vendas do Cofre atribuídas ao seu link, conforme as regras do programa.",
  ],
  [
    "Qual plano eu escolho?",
    "Se você quer criar e postar a primeira novelinha, comece pelas 13 videoaulas do Básico. Se quer também aprender a ganhar dinheiro com ela, o Completo inclui 25 videoaulas, mensagens pra abordar clientes e marcas, um modelo de acordo e um plano de 30 dias.",
  ],
  [
    "O que eu recebo depois da compra?",
    "Assim que o pagamento for aprovado, você recebe acesso à área de membros. Lá você assiste às aulas em vídeo e baixa os materiais do seu plano.",
  ],
  [
    "Tenho garantia de ganhar dinheiro ou de ter as mesmas views?",
    "Não. Os números que mostro são do meu perfil, que já tinha público. O alcance varia de vídeo pra vídeo. A renda depende do caminho que você escolher e dos resultados que alcançar. Pra receber por visualizações, você precisa cumprir as regras da plataforma.",
  ],
  [
    "Tem algum custo além do curso?",
    "Sim. Os créditos de geração de IA são pagos à parte nos dois planos. O valor varia conforme o uso. O curso tem pagamento único.",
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
  // Só exibe o controle quando o build contém a trilha preparada em volume baixo.
  const music = root + "/trilha-baixa.m4a";
  const hasMusic = existsSync(join(process.cwd(), "public", music));
  return (
    <main
      className={[s.cofre, ui.page, editorial.variable].join(" ")}
      id="inicio"
    >
      {process.env.COFRE_LOCAL !== "1" && <MetaPixel value={regularPrice} />}
      <Effects />
      {hasMusic && <Soundtrack src={music} />}
      <Hero />
      <Reels />
      <section className={s.inside} id="dinheiro">
        <div className={s.width} data-enter="">
          <div className={s.turn}>
            <p className={ui.kicker}>Monetização</p>
            <h2>
              Três caminhos pra <em>ganhar dinheiro.</em>
            </h2>
            <p>
              Você pode começar com uma história no seu perfil ou produzir a
              primeira sob encomenda.
            </p>
            <PlansLink>Quero aprender a monetizar</PlansLink>
          </div>
          <div>
            <ol>
              {incomeIdeas.map(([heading, copy]) => (
                <li key={heading}>
                  <h3>{heading}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
            <aside className={s.example}>
              <h3>Quanto cobrar por um vídeo?</h3>
              <p>
                A{" "}
                <a
                  href="https://ludificando.com/seuvideo/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ludificando
                </a>{" "}
                anuncia um vídeo 3D de até 30 segundos por{" "}
                <strong>R$&nbsp;127</strong>. É uma referência de preço, sem
                garantia de venda.
              </p>
              <p>
                No <strong>Completo</strong>, você aprende a calcular o seu
                preço e recebe um modelo de acordo pra fechar com o cliente.
              </p>
            </aside>
          </div>
        </div>
      </section>
      <section className={s.demo} id="como">
        <div className={s.width} data-enter="">
          <div id="guia" className={s.guide}>
            <p className={s.label}>
              <Clapperboard size={18} aria-hidden /> Como funciona
            </p>
            <h2>
              Do zero ao vídeo postado <em>em 4 passos.</em>
            </h2>
            <p>
              Em <strong>menos de 1 hora de aula</strong>, você aprende a criar
              sua primeira novelinha. Sem câmera, sem estúdio e sem saber
              desenhar.
            </p>
            <ol className={s.steps}>
              {steps.map(({ title, icon: Icon }, index) => (
                <li key={title}>
                  <Icon size={25} aria-hidden />
                  {title}
                  {index < steps.length - 1 && (
                    <ArrowRight className={s.nextStep} size={16} aria-hidden />
                  )}
                </li>
              ))}
            </ol>
          </div>
          <Demo />
          <Compare />
        </div>
        <a className={s.textLink} href="#grade">
          Conhecer as aulas <ChevronDown size={18} aria-hidden />
        </a>
      </section>
      <Grade />
      <section className={[s.plans, display.variable].join(" ")} id="planos">
        <div className={s.width}>
          <h2 className={t.title}>
            Escolha seu <em>ingresso.</em>
          </h2>
          <p>
            Pagamento&nbsp;único · Acesso&nbsp;imediato ·
            7&nbsp;dias&nbsp;de&nbsp;garantia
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
                        Sem o módulo <strong>Ganhar Dinheiro</strong>.
                      </span>
                    </div>
                  ) : (
                    <div className={t.bonus}>
                      <Star size={18} fill="currentColor" aria-hidden />
                      <span>
                        <b>12 aulas a mais que no Básico</b> e um modelo de
                        acordo pra fechar com o cliente.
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
      <section className={s.closing}>
        <div className={s.width} data-enter="">
          <h2>
            Sua primeira novelinha pode estar no ar <em>ainda esta semana.</em>
          </h2>
          <PlansLink>Quero ganhar com novelinhas</PlansLink>
          <p>Resultados variam de pessoa para pessoa.</p>
        </div>
      </section>
      <CofreFooter />
    </main>
  );
}
