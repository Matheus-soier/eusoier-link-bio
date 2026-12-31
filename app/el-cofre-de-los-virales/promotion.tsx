import { Star } from "lucide-react";
import s from "../cofre-dos-virais/promotion.module.css";

const highlights = [
  "Mininovela 3D con IA",
  "+10 millones de vistas en 24 h",
  "Sin salir en cámara",
  "Sin saber dibujar",
  "De cero al video publicado",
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
