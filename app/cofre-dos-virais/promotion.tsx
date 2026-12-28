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

const key = "cofre:desafio-48h";
const duration = 48 * 3600;
const Clock = createContext<{ left: number; start: () => void } | null>(null);

function hhmmss(left: number) {
  return [Math.floor(left / 3600), Math.floor((left % 3600) / 60), left % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

function newDeadline() {
  const end = Date.now() + duration * 1000;
  try {
    localStorage.setItem(key, String(end));
  } catch {
    // The countdown still works for this visit if storage is blocked.
  }
  return end;
}

export function ChallengeClock({ children }: { children: ReactNode }) {
  const [end, setEnd] = useState(0);
  const [left, setLeft] = useState(duration);

  useEffect(() => {
    function restore() {
      let saved = 0;
      try {
        saved = Number(localStorage.getItem(key));
      } catch {}
      const valid = saved > 0 && saved <= Date.now() + duration * 1000;
      setEnd(valid ? saved : newDeadline());
    }
    function sync(event: StorageEvent) {
      if (event.key === key) restore();
    }
    restore();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!end) return;
    let id: number;
    function tick() {
      const seconds = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.min(duration, Math.max(0, seconds)));
      if (seconds <= 0) window.clearInterval(id);
    }
    id = window.setInterval(tick, 1000);
    tick();
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, [end]);

  function start() {
    if (left === 0) setEnd(newDeadline());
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
        contagem começa na primeira visita e não altera o preço do curso.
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
