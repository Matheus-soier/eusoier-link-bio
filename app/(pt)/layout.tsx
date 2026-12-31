import type { Metadata, Viewport } from "next";
import SiteDocument from "../SiteDocument";
import { profile } from "@/lib/content";

const title = `${profile.name} — ${profile.headline.replace(/\.$/, "")}`;

export const metadata: Metadata = {
  title,
  description: profile.bio,
  metadataBase: new URL(profile.url),
  openGraph: {
    title,
    description: profile.bio,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.bio,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="pt-BR">{children}</SiteDocument>;
}
