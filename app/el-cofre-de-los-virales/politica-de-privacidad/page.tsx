import { company, Contact } from "../CofreFooter";
import LegalPage, { legalMetadata } from "../LegalPage";

export const metadata = legalMetadata(
  "privacy",
  "Información sobre las cookies, la medición de anuncios y el contacto de privacidad de El Cofre de los Virales.",
);

export default function PrivacyInfo() {
  return (
    <LegalPage
      current="privacy"
      intro="Puedes ver los ejemplos y comparar los planes sin registrarte."
      chapters={[
        {
          id: "visita",
          title: "Cómo medimos las visitas",
          content: (
            <>
              <p>
                Al abrir esta página se carga el píxel de Meta. Registra la visita,
                la vista del curso y los clics para ir al pago, con el precio de la
                oferta elegida en dólares. El aviso de cookies es informativo.
              </p>
              <p>
                Si llegaste desde un anuncio, los identificadores de campaña y
                de clic pueden acompañar el enlace de pago. Puedes gestionar
                o eliminar las cookies desde tu navegador.
              </p>
              <p>
                Consulta la <a href="https://www.facebook.com/privacy/policy/">política de privacidad de Meta</a>
                {" "}y el <a href="https://vercel.com/legal/privacy-notice">aviso de privacidad de Vercel</a>,
                que aloja esta página.
              </p>
            </>
          ),
        },
        {
          id: "pago",
          title: "Pago y acceso al curso",
          content: (
            <p>
              Hotmart gestiona el pago y el área de miembros. Esta página
              no te pide el número de tu tarjeta. Consulta la{" "}
              <a href="https://hotmart.com/es/legal/privacidad-de-datos">
                política de privacidad de Hotmart
              </a>.
            </p>
          ),
        },
        {
          id: "contacto",
          title: "Contacto de privacidad",
          content: (
            <p>
              Si tienes una consulta sobre tus datos o quieres solicitar su
              acceso, corrección o eliminación, escribe a {company.name} en{" "}
              <Contact />.
            </p>
          ),
        },
      ]}
    />
  );
}
