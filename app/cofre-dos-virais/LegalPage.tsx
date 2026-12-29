import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUp, CalendarDays } from "lucide-react";
import { profile } from "@/lib/content";
import CofreFooter, { Brand, documents, root } from "./CofreFooter";
import s from "./cofre.module.css";
import styles from "./legal.module.css";

export const viewport = { themeColor: "#070e1d" };

type DocumentKey = keyof typeof documents;
type Chapter = {
  id: string;
  title: string;
  content: ReactNode;
};

export function legalMetadata(key: DocumentKey, description: string): Metadata {
  const doc = documents[key];
  const title = doc.title + " | Cofre dos Virais";
  const url = profile.url + doc.path;
  const images = [profile.url + root + "/novelinha-3d.jpg"];
  return {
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
    twitter: { title, description, card: "summary_large_image", images },
  };
}

export default function LegalPage({
  current,
  intro,
  chapters,
}: {
  current: DocumentKey;
  intro: ReactNode;
  chapters: Chapter[];
}) {
  const updatedDay = current === "privacy" ? 29 : 28;
  return (
    <div className={s.cofre} id="inicio">
      <header className={styles.header}>
        <div className={s.width}>
          <Brand href={root} />
          <a href={root} className={styles.back}>
            <ArrowLeft size={17} aria-hidden /> Voltar ao Cofre
          </a>
        </div>
      </header>
      <main className={styles.page}>
        <div className={s.width}>
          <div className={styles.intro}>
            <p className={styles.date}>
              <CalendarDays size={15} aria-hidden />
              <time dateTime={`2026-12-${updatedDay}`}>
                Atualizado em {updatedDay} de dezembro de 2026
              </time>
            </p>
            <h1>{documents[current].title}</h1>
            <p>{intro}</p>
          </div>
          <div className={styles.body}>
            <nav aria-label="Nesta página">
              <h2>Nesta página</h2>
              <ol>
                {chapters.map(({ id, title }) => (
                  <li key={id}>
                    <a href={"#" + id}>{title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.text}>
              {chapters.map(({ id, title, content }, i) => (
                <section key={id} id={id} aria-labelledby={"titulo-" + id}>
                  <h2 id={"titulo-" + id}>
                    <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    {title}
                  </h2>
                  {content}
                </section>
              ))}
              <a href="#inicio" className={styles.back}>
                <ArrowUp size={16} aria-hidden /> Voltar ao topo
              </a>
            </div>
          </div>
        </div>
      </main>
      <CofreFooter current={current} />
    </div>
  );
}
