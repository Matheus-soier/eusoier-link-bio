import { ArrowUpRight, Mail } from "lucide-react";
import s from "./cofre.module.css";
import ui from "./cinema.module.css";

export function Wordmark() {
  return (
    <a
      href="#inicio"
      className={ui.wordmark}
      aria-label="Cofre dos Virais, início"
    >
      <img
        src={root + "/logo-horizontal.webp"}
        width={660}
        height={264}
        alt="Cofre dos Virais"
      />
    </a>
  );
}

export const root = "/cofre-dos-virais";
export const company = {
  name: "SINAPSE INTELIGENCIA ARTIFICIAL E MARKETING LTDA",
  id: "60.844.823/0001-25",
  email: "contato@snps.ai",
  address:
    "Av. Paulista, 726, conj. 1202, Bela Vista, São Paulo/SP, CEP 01310-910",
};

export const documents = {
  privacy: {
    title: "Política de Privacidade",
    path: root + "/politica-de-privacidade",
  },
  terms: { title: "Termos de Uso", path: root + "/termos-de-uso" },
};

export function Brand({ href = "#inicio" }: { href?: string }) {
  return (
    <a
      className={s.brand}
      href={href}
      aria-label={
        href === "#inicio"
          ? "Cofre dos Virais, voltar ao topo"
          : "Voltar ao Cofre dos Virais"
      }
    >
      <img src={root + "/soier.webp"} width="54" height="54" alt="" />
      <span>
        Cofre dos <strong>Virais</strong>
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
          {current ? <Brand href={root} /> : <Wordmark />}
          <nav aria-label="Informações legais">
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
          {!current && (
            <p className={ui.privacy}>
              Usamos o Pixel da Meta e cookies para medir anúncios.{" "}
              <a
                href={documents.privacy.path + "#visita"}
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacidade
              </a>
            </p>
          )}
          <p>
            Esta página é independente e não tem vínculo, patrocínio ou endosso
            do Google ou do Facebook (Meta).
          </p>
        </div>
      </div>
    </footer>
  );
}
