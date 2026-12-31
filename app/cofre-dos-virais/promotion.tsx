import { Sparkle } from "lucide-react";
const highlights = [
  "Sem aparecer",
  "Sem saber desenhar",
  "Comece do zero",
  "Do roteiro ao vídeo publicado",
];

export function Marquee() {
  return Array.from({ length: 4 }, (_, index) => (
    <div key={index} aria-hidden={index !== 0}>
      {highlights.map((item) => (
        <span key={item}>
          <Sparkle size={12} fill="currentColor" aria-hidden />
          {item}
        </span>
      ))}
    </div>
  ));
}
