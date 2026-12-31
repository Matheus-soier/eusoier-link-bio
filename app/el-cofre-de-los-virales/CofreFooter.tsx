import { ArrowUpRight, Mail } from "lucide-react";
import s from "../cofre-dos-virais/cofre.module.css";

export const root = "/el-cofre-de-los-virales";
export const company = {
  name: "SINAPSE INTELIGENCIA ARTIFICIAL E MARKETING LTDA",
  id: "60.844.823/0001-25",
  email: "contato@snps.ai",
  address:
    "Av. Paulista, 726, conj. 1202, Bela Vista, São Paulo/SP, CEP 01310-910",
};

export const documents = {
  privacy: {
    title: "Privacidad y cookies",
    path: root + "/politica-de-privacidad",
  },
  terms: { title: "Información de compra", path: root + "/terminos-de-uso" },
};

export function Brand({ href = "#inicio" }: { href?: string }) {
  return (
    <a
      className={s.brand}
      href={href}
      aria-label={
        href === "#inicio"
          ? "El Cofre de los Virales, volver arriba"
          : "Volver a El Cofre de los Virales"
      }
    >
      <img src={root + "/soier.webp"} width="54" height="54" alt="" />
      <span>
        El Cofre de los <strong>Virales</strong>
      </span>
    </a>
  );
}

export function Contact() {
  return <a href={"mailto:" + company.email}>{company.email}</a>;
}

export default function CofreFooter({
  current,
}: {
  current?: keyof typeof documents;
}) {
  return (
    <footer className={s.footer}>
      <div className={s.width}>
        <div className={s.footerTop}>
          <Brand href={current ? root : "#inicio"} />
          <nav aria-label="Información legal">
            {Object.entries(documents).map(([key, doc]) => (
              <a
                key={key}
                href={doc.path}
                aria-current={key === current ? "page" : undefined}
                target={current ? undefined : "_blank"}
                rel={current ? undefined : "noopener"}
              >
                {doc.title}
                {!current && <ArrowUpRight size={14} aria-hidden />}
              </a>
            ))}
          </nav>
          <a
            href="https://www.instagram.com/eusoier/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @eusoier <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
        <div className={s.company}>
          <div>
            <strong>{company.name}</strong>
            <span>CNPJ {company.id}</span>
            <address>{company.address}</address>
          </div>
          <div className={s.contact}>
            <span>
              <Mail size={15} aria-hidden />
              <Contact />
            </span>
            <small>© 2026 Matheus Soier</small>
          </div>
        </div>
        <div className={s.finePrint} id="cookies">
          <p>
            Esta página es independiente y no tiene vínculo, patrocinio ni
            respaldo de Google o de Facebook (Meta).
          </p>
        </div>
      </div>
    </footer>
  );
}
