import type { Metadata, Viewport } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  ArrowRight,
  ArrowDown,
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
import { Fraunces } from "next/font/google";
import { Marquee } from "./promotion";
import t from "../cofre-dos-virais/tickets.module.css";
import g from "../cofre-dos-virais/guarantee.module.css";
import Reels from "./Reels";
import Grade from "./Grade";
import CofreFooter, { Brand, Contact, documents, root } from "./CofreFooter";
import { MetaPixel } from "./MetaPixel";
import meta from "../cofre-dos-virais/meta.module.css";
import Soundtrack from "./Soundtrack";
import s from "../cofre-dos-virais/cofre.module.css";
import es from "./latam.module.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["900"],
  variable: "--ticket-display",
});
const url = profile.url + root;
const title =
  "El Cofre de los Virales | Aprende a crear y vender mininovelas 3D con IA";
const description =
  "Aprende con Matheus Soier a crear y publicar mininovelas 3D con IA, sin salir en cámara y sin saber dibujar. Conoce 3 formas de cobrar por tus historias.";
const images = [
  {
    url: url + "/compartir.jpg",
    width: 1200,
    height: 630,
    alt: "Matheus Soier en El Cofre de los Virales",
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
    locale: "es_419",
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};
export const viewport: Viewport = { themeColor: "#070e1d" };

const regularPrice = 12;
const offers = [
  {
    name: "Completo",
    value: regularPrice,
    href: "https://pay.hotmart.com/S109321921Y?off=isy4v3rb",
    desc: "Aprende a crear, publicar y monetizar tus mininovelas.",
    items: [
      ["25 clases en video", "en 9 módulos, con todo lo del Básico."],
      ["Módulo Ganar dinero", "con un plan de acción de 30 días."],
      ["Mensajes listos", "para hablar con clientes y marcas."],
      ["5 estructuras de historia", "para crear nuevos episodios."],
      [
        "Análisis de cinco videos míos",
        "para entender qué atrapa la atención.",
      ],
      ["Kit de producción", "para agilizar los próximos videos."],
    ],
  },
  {
    name: "Básico",
    upgrade: {
      value: 9,
      regularPrice,
      href: "https://pay.hotmart.com/S109321921Y?off=a6zmqjav",
    },
    value: 5,
    href: "https://pay.hotmart.com/S109321921Y?off=xkt9xo90",
    desc: "Aprende a crear y publicar tu primera mininovela.",
    items: [
      ["13 clases en video", "en 5 módulos, de la idea a la publicación."],
      ["El despertador", "con la historia lista para que practiques."],
      ["Tu personaje 3D", "a partir de tus fotos."],
    ],
  },
];

const incomeIdeas = [
  [
    "Monetiza tus vistas",
    "Algunas plataformas pagan por las visualizaciones de tus videos. Las reglas cambian según el país. Empieza por revisar en el panel de monetización si tu perfil las cumple.",
  ],
  [
    "Crece y vende",
    "Muestra tu producto dentro de una historia e invita a quien la vio a conocer tu oferta en el enlace del perfil.",
  ],
  [
    "Ofrece el servicio",
    "Produce mininovelas para personas y empresas, y cobra por video. Para empezar, crea una escena de 10 segundos con un personaje ficticio y ofrécele la historia completa a un negocio de tu barrio.",
  ],
];

const steps = [
  { title: "Elige la historia", icon: BookOpen },
  { title: "Conviértete en personaje", icon: UserRound },
  { title: "Dale vida", icon: Clapperboard },
  { title: "Publica.", icon: Send },
];

const questions = [
  [
    "¿Tengo que salir en cámara o saber dibujar?",
    "No. Puedes ser el personaje de tu mininovela sin salir en cámara y sin tener experiencia con el dibujo.",
  ],
  [
    "Nunca usé IA. ¿Puedo seguir las clases?",
    "Sí. Las clases empiezan desde cero. Ya tienes una historia lista para practicar, El despertador, y puedes seguir el paso a paso hasta publicar tu primer video.",
  ],
  [
    "¿Las clases están en español?",
    "Sí. Todas las clases tienen narración, subtítulos y materiales en español. Algunas capturas de mi cuenta y mis Reels publicados aparecen en portugués, porque mi perfil es de Brasil.",
  ],
  [
    "¿Necesito una computadora potente?",
    "No. El video se genera en línea, y puedes montarlo y publicarlo desde el celular. El kit opcional del Completo, para producir más rápido, usa computadora y puede requerir una suscripción aparte.",
  ],
  [
    "¿Cuánto gasto en créditos por video?",
    "Para crear la mininovela El despertador, de 31 segundos, usé 204 créditos. En los planes mensuales que consulté el 28/12/2026, eso equivale a entre US$ 2.45 y US$ 2.78, sin impuestos. Es la parte usada del plan, que contratas aparte. El costo cambia con la duración, la resolución y las escenas que rehagas.",
  ],
  [
    "¿En cuánto tiempo empiezo a ver resultados?",
    "En menos de una hora de clases aprendes a crear y publicar tu primera mininovela. Para producir el video, reserva unas horas. No hay un plazo garantizado para ganar seguidores, tener vistas o cerrar la primera venta.",
  ],
  [
    "¿Puedo venderles videos a clientes con lo que aprendí?",
    "Sí. Puedes cobrar por historias originales. Acuerda con el cliente dónde va a circular el video y usa imágenes, voces y música autorizadas para uso comercial. Los materiales del curso son para tu uso y no se pueden revender.",
  ],
  [
    "¿Qué plan elijo?",
    "Si quieres crear y publicar tu primera mininovela, empieza por las 13 clases del Básico. Si también quieres aprender a venderla como servicio, el Completo incluye 25 clases, mensajes para escribirles a clientes y marcas, un modelo de acuerdo y un plan de 30 días.",
  ],
  [
    "¿Qué recibo después de la compra?",
    "En cuanto se apruebe el pago, recibes acceso al área de miembros. Ahí ves las clases en video y descargas los materiales de tu plan.",
  ],
  [
    "¿Me garantizan ganar dinero o tener las mismas vistas?",
    "No. Los números que muestro son de mi perfil, que ya tenía público. El alcance varía de un video a otro. Los ingresos dependen del camino que elijas y de los resultados que logres. Para cobrar por visualizaciones, tienes que cumplir las reglas de la plataforma en tu país.",
  ],
  [
    "¿Hay algún costo además del curso?",
    "Sí. Los créditos de generación con IA se pagan aparte en los dos planes. El valor cambia según el uso. El curso es de pago único. La página de pago convierte el precio en dólares a tu moneda y puede incluir los impuestos de tu país.",
  ],
];

function PlansLink({ children }: { children: React.ReactNode }) {
  return (
    <a href="#planes" className={s.go}>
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
              id="anillo-garantia"
              d="M 100,183 a 83,83 0 1,1 0,-166 a 83,83 0 1,1 0,166"
            />
          </defs>
          <text>
            <textPath
              href="#anillo-garantia"
              textLength="504"
              lengthAdjust="spacing"
            >
              GARANTÍA DEL COFRE ✦ 15 DÍAS ✦
            </textPath>
          </text>
        </svg>
        <div className={g.coin}>
          <span>15</span> DÍAS
        </div>
      </div>
      <div>
        <h2 id="titulo-garantia">
          15 días de garantía. <br />
          El drama, solo en la mininovela.
        </h2>
        <p>
          Si el curso no es para ti, pide el{" "}
          <a
            href="https://refund.hotmart.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            reembolso completo en refund.hotmart.com
          </a>
          . Tienes 15 días para pedirlo, con el número de transacción que te
          llega por correo. El plazo también aparece en la página de pago.
        </p>
      </div>
    </section>
  );
}

export default function Cofre() {
  // Só exibe o controle quando o build contém a trilha preparada em volume baixo.
  const music = "/cofre-dos-virais/trilha-baixa.m4a";
  const hasMusic = existsSync(join(process.cwd(), "public", music));
  return (
    <main className={s.cofre} id="inicio" lang="es-419">
      <MetaPixel value={regularPrice} />
      <Effects />
      <header className={s.header}>
        <Marquee />
        <div className={s.width}>
          <Brand />
          <nav aria-label="En esta página">
            <a href="#reels">Los Reels</a>
            <a href="#dinero">Cómo cobrar</a>
            <a href="#como">Demostración</a>
            <a href="#clases">Clases</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
        </div>
      </header>
      {hasMusic && <Soundtrack src={music} />}
      <section
        className={[s.hero, es.hero].join(" ")}
        aria-labelledby="promesa"
      >
        <div className={s.scene}>
          <img
            src="/cofre-dos-virais/heroi.webp"
            alt="SOIER, con gorra azul, abre el cofre iluminado, del que sale una cinta de película."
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
            <h1 id="promesa">
              Aprende a crear <br />
              y vender mininovelas <br />
              <em>
                3D hechas con IA.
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
              Con ellas hice más de 10 millones de vistas en 24 horas. En el
              Cofre te muestro cómo crear la tuya, publicarla y ofrecerla como
              servicio.
            </p>
            <p className={s.benefits}>
              Sin salir en cámara · Sin&nbsp;saber&nbsp;dibujar<span> · </span>
              <strong>Desde&nbsp;cero</strong>
            </p>
            <a className={s.sample} href="#reels">
              Ver los videos <ArrowDown size={19} aria-hidden />
            </a>
            <aside className={meta.notice} aria-label="Cookies de publicidad">
              <p>
                Usamos el píxel de Meta y cookies para medir los anuncios.{" "}
                <a
                  href={documents.privacy.path + "#visita"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacidad
                </a>
              </p>
            </aside>
          </div>
        </div>
      </section>
      <Reels />
      <section className={s.inside} id="dinero">
        <div className={s.width} data-enter="">
          <div className={s.turn}>
            <h2>
              Ves mininovelas todos los días.{" "}
              <em>Ahora puedes hacer las tuyas.</em>
            </h2>
            <div className={s.poster}>
              <img
                src="/cofre-dos-virais/diretor.webp"
                loading="lazy"
                width={1122}
                height={1402}
                alt="SOIER en el estudio con el personaje de El despertador."
              />
            </div>
          </div>
          <div>
            <h2 className={s.incomeTitle}>
              <em>3 caminos</em> para cobrar por tus mininovelas.
            </h2>
            <ol>
              {incomeIdeas.map(([heading, copy]) => (
                <li key={heading}>
                  <h3>{heading}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
            <aside className={s.example}>
              <h3>¿Cuánto cobrar por un video?</h3>
              <p>
                Depende de tus horas, de tus costos y de dónde va a usarlo el
                cliente. En el <strong>Completo</strong> aprendes a calcular tu
                precio y recibes un modelo de acuerdo para cerrar con el
                cliente.
              </p>
            </aside>
            <PlansLink>Quiero aprender a monetizar</PlansLink>
          </div>
        </div>
      </section>
      <section className={s.demo} id="como">
        <div className={s.width} data-enter="">
          <div id="guia" className={s.guide}>
            <p className={s.label}>
              <Clapperboard size={18} aria-hidden /> Cómo funciona
            </p>
            <h2>
              De cero al video publicado <em>en 4 pasos.</em>
            </h2>
            <p>
              En <strong>menos de 1 hora de clases</strong>, aprendes a crear tu
              primera mininovela. Sin cámara, sin estudio y sin saber dibujar.
            </p>
            <ol className={[s.steps, es.steps].join(" ")}>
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
        <a className={s.textLink} href="#clases">
          Conocer las clases <ChevronDown size={18} aria-hidden />
        </a>
      </section>
      <Grade />
      <section className={[s.plans, display.variable].join(" ")} id="planes">
        <div className={s.width}>
          <img
            className={s.seal}
            loading="lazy"
            width="196"
            height="180"
            src={root + "/marca.webp"}
            alt="El Cofre de los Virales"
          />
          <h2 className={t.title}>
            Elige tu <em>boleto.</em>
          </h2>
          <p>
            Pago&nbsp;único · Acceso&nbsp;inmediato ·
            15&nbsp;días&nbsp;de&nbsp;garantía
          </p>

          <aside className={es.availability} role="status">
            <strong>Inscripciones todavía cerradas.</strong>{" "}
            Los enlaces te permiten consultar la disponibilidad en Hotmart.
            Si necesitas ayuda, escribe a <Contact />.
          </aside>
          <div className={t.tickets}>
            {offers.map(({ name, value, href, desc, items, upgrade }, i) => (
              <article key={name} className={i === 0 ? t.gold : t.silver}>
                <div className={t.top}>
                  <span>
                    <Ticket size={18} aria-hidden />{" "}
                    {i === 0 ? "Boleto dorado" : "Boleto simple"}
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
                    <span>US$</span>
                    {value}
                  </div>
                  <small>pago único · sin mensualidad</small>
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
                        Sin el módulo <strong>Ganar dinero</strong>.
                      </span>
                    </div>
                  ) : (
                    <div className={t.bonus}>
                      <Star size={18} fill="currentColor" aria-hidden />
                      <span>
                        <b>12 clases más que en el Básico</b> y un modelo de
                        acuerdo para cerrar con el cliente.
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
                    COFRE DE LOS VIRALES · {i === 0 ? "ORO" : "SIMPLE"}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a className={s.notice} href="#garantia">
            <ShieldCheck size={16} aria-hidden /> 15 días de garantía
          </a>
        </div>
      </section>
      <div className={s.width}>
        <Guarantee />
      </div>
      <section className={s.faq} id="preguntas">
        <div className={s.width}>
          <h2>
            ¿Te quedó alguna <em>duda?</em>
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
            Tu primera mininovela puede estar publicada{" "}
            <em>esta misma semana.</em>
          </h2>
          <PlansLink>Quiero crear mi mininovela</PlansLink>
          <p>Los resultados varían de una persona a otra.</p>
        </div>
      </section>
      <CofreFooter />
    </main>
  );
}
