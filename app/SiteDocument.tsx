import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export default function SiteDocument({
  lang,
  children,
  className,
}: {
  lang: "pt-BR" | "es-419";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <html
      lang={lang}
      className={[geistSans.variable, geistMono.variable, className]
        .filter(Boolean)
        .join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
