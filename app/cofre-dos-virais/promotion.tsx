"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ArrowUp, Star, Timer, ChevronDown } from "lucide-react";
import s from "./promotion.module.css";

const highlights = [
  "Desafio de 48h",
  "Sua primeira novelinha 3D",
  "A partir de R$ 9,90",
  "Pagamento único",
  "Por mais R$ 20, leve o kit completo",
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

const duration = 48 * 3600;
const Clock = createContext<{ left: number; start: () => void } | null>(null);

function hhmmss(left: number) {
  return [Math.floor(left / 3600), Math.floor((left % 3600) / 60), left % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function ChallengeClock({ children }: { children: ReactNode }) {
  const [round, setRound] = useState(0);
  const [left, setLeft] = useState(duration);

  useEffect(() => {
    const end = Date.now() + duration * 1000;
    const id = window.setInterval(tick, 1000);
    function tick() {
      const seconds = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.min(duration, Math.max(0, seconds)));
      if (seconds <= 0) window.clearInterval(id);
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, [round]);

  function start() {
    if (left === 0) setRound((previous) => previous + 1);
  }

  return <Clock.Provider value={{ left, start }}>{children}</Clock.Provider>;
}

export function Deadline({ compact = false }: { compact?: boolean }) {
  const clock = useContext(Clock);
  if (!clock) throw new Error("Deadline requires ChallengeClock");
  const { left, start } = clock;
  if (compact)
    return (
      <a href="#desafio" className={s.clock}>
        <Timer size={18} aria-hidden />
        <span>
          Desafio 48h
          <b>{hhmmss(left)}</b>
        </span>
        <ChevronDown size={14} aria-hidden />
      </a>
    );
  return (
    <aside id="desafio" className={s.challenge}>
      <div>
        <Timer size={25} aria-hidden />
        <strong>Desafio de 48h</strong>
      </div>
      <p>
        Crie seu personagem no primeiro dia e monte o Reel no segundo. A
        contagem recomeça a cada abertura da página e não altera o preço do
        curso.
      </p>
      <div>
        <time>{hhmmss(left)}</time>
        <a href="#planos" onClick={start}>
          Iniciar desafio <ArrowUp size={16} aria-hidden />
        </a>
      </div>
    </aside>
  );
}
