import type { Metadata } from "next";
import SiteDocument from "../SiteDocument";

export const metadata: Metadata = {
  metadataBase: new URL("https://matheussoier.com"),
};

export default function EsLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="es-419">{children}</SiteDocument>;
}
