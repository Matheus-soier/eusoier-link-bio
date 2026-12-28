"use client";
import { useEffect, useState } from "react";
import { Play, Pause, Star, Timer, ChevronDown } from "lucide-react";
import s from "./promotion.module.css";

const highlights = [
  "Desafio de 48h",
  "Sua primeira novelinha 3D",
  "A partir de R$ 9,90",
  "Pagamento único",
  "Por mais R$ 20, leve o kit completo",
];
export function Marquee() {
  const [paused, pause] = useState(false);
  return (
    <div className={s.band}>
      <div
        className={s.line}
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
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
      <button
        aria-label={paused ? "Retomar avisos" : "Pausar avisos"}
        onClick={() => pause((p) => !p)}
      >
        {paused ? <Play size={13} /> : <Pause size={13} />}
      </button>
    </div>
  );
}

const key = "cofre:desafio-48h",
  duration = 48 * 3600;
function hhmmss(left: number) {
  return [Math.floor(left / 3600), Math.floor((left % 3600) / 60), left % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
export function Deadline({ compact = false }: { compact?: boolean }) {
  const [end, setEnd] = useState(0),
    [left, setLeft] = useState(duration);
  useEffect(() => {
    function refresh() {
      try {
        const saved = Number(localStorage.getItem(key));
        if (saved > 0 && saved <= Date.now() + duration * 1000) setEnd(saved);
      } catch {}
    }
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("cofre:start", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("cofre:start", refresh);
    };
  }, []);
  useEffect(() => {
    if (!end) return;
    const tick = () =>
      setLeft(
        Math.min(duration, Math.max(0, Math.ceil((end - Date.now()) / 1000))),
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [end]);
  function start() {
    const next = Date.now() + duration * 1000;
    setLeft(duration);
    setEnd(next);
    try {
      localStorage.setItem(key, String(next));
    } catch {}
    window.dispatchEvent(new Event("cofre:start"));
  }
  if (compact)
    return (
      <a href="#desafio" className={s.clock}>
        <Timer size={18} aria-hidden />
        <span>
          {end ? "Meu desafio" : "Desafio 48h"}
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
        No primeiro dia, crie seu personagem. No segundo, monte o Reel. O
        relógio marca o seu desafio e não altera o preço do curso.
      </p>
      <div>
        <time>{hhmmss(left)}</time>
        {!end || left === 0 ? (
          <button type="button" onClick={start}>
            {end ? "Recomeçar" : "Iniciar desafio"}{" "}
            <Play size={13} fill="currentColor" aria-hidden />
          </button>
        ) : (
          <span>Desafio em andamento</span>
        )}
      </div>
    </aside>
  );
}
