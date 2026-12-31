import SiteDocument from "../SiteDocument";
import ui from "./cinema.module.css";

export { metadata, viewport } from "../(pt)/layout";

export default function CofreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument lang="pt-BR" className={ui.document}>
      {children}
    </SiteDocument>
  );
}
