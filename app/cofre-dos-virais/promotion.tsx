import { Star } from "lucide-react";
import s from "./promotion.module.css";

const highlights = [
  "Novelinha 3D com IA",
  "+10 milhões de views em 24h",
  "Sem aparecer",
  "Sem saber desenhar",
  "Do zero ao vídeo postado",
];
export function Marquee() {
  return (
    <div className={s.band}>
      <div className={s.line}>
        {Array.from({ length: 4 }, (_, index) => (
          <div aria-hidden={index !== 0} key={index}>
            {highlights.map((item) => (
              <span key={item}>
                <Star size={12} fill="currentColor" aria-hidden />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
