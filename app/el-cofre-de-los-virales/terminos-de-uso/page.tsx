import { root, Contact } from "../CofreFooter";
import LegalPage, { legalMetadata } from "../LegalPage";

export const metadata = legalMetadata(
  "terms",
  "Compara los planes de El Cofre de los Virales y consulta cómo pagar, acceder al curso o pedir ayuda.",
);

export default function PurchaseInfo() {
  return (
    <LegalPage
      current="terms"
      intro="El Cofre es un curso digital en español. Pagas una sola vez por el plan que elijas."
      chapters={[
        {
          id: "planes",
          title: "Qué incluye cada plan",
          content: (
            <>
              <p>
                El Básico cuesta US$ 5 e incluye 13 clases en 5 módulos.
                El Completo cuesta US$ 12 e incluye 25 clases en 9 módulos,
                con el módulo Ganar dinero y el kit de producción. Si al elegir
                el Básico aceptas la oferta especial, pagas US$ 9 en total por el Completo.
              </p>
              <p>
                Los créditos de IA para crear tus videos se pagan aparte.
                Los resultados varían y el curso no garantiza ingresos.
              </p>
              <p><a href={root + "#planes"}>Comparar los planes</a></p>
            </>
          ),
        },
        {
          id: "pago",
          title: "Pago y acceso",
          content: (
            <p>
              Revisa el importe final, la moneda y las formas de pago en Hotmart
              antes de confirmar. Una vez aprobado el pago, entra en{" "}
              <a href="https://consumer.hotmart.com/">Mis compras</a> con el
              correo que usaste para comprar. Consulta los{" "}
              <a href="https://hotmart.com/es/legal/plazo-de-compra">términos de compra de Hotmart</a>.
            </p>
          ),
        },
        {
          id: "ayuda",
          title: "Garantía y ayuda",
          content: (
            <p>
              La garantía es de 15 días. Para solicitar un reembolso, entra en{" "}
              <a href="https://refund.hotmart.com/">refund.hotmart.com</a> con
              el número de transacción de tu correo de compra. Si necesitas
              ayuda, escribe a <Contact />.
            </p>
          ),
        },
      ]}
    />
  );
}
