"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, MoveHorizontal, Play } from "lucide-react";
import s from "./cofre.module.css";

export function Effects() {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const intro = document.getElementById("promessa")!;
    const plans = document.getElementById("planos")!;
    const update = () =>
      setSticky(
        intro.getBoundingClientRect().bottom < -200 &&
          plans.getBoundingClientRect().top > window.innerHeight + 160,
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(s.entered);
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll("[data-enter]")
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return sticky ? (
    <a href="#planos" className={s.sticky}>
      Ver planos a partir de R$ 9,90 <ArrowRight size={18} aria-hidden />
    </a>
  ) : null;
}

export function Sample() {
  return (
    <a className={s.sample} href="#reels">
      <span>
        <Play size={14} fill="currentColor" aria-hidden />
      </span>
      Ver os Reels
    </a>
  );
}

export function Compare() {
  const [split, setSplit] = useState(44);
  const touched = useRef(false);
  const photo = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = photo.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let handle = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        let start = 0;
        function tick(ms: number) {
          if (touched.current) return;
          if (!start) start = ms;
          const t = Math.min((ms - start) / 1800, 1);
          setSplit(
            44 +
              Math.round(
                27 * Math.sin(t * 2 * Math.PI) * Math.sin(t * Math.PI),
              ),
          );
          if (t < 1) handle = requestAnimationFrame(tick);
        }
        handle = requestAnimationFrame(tick);
      },
      { threshold: 0.55 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(handle);
    };
  }, []);
  return (
    <figure className={s.compare} ref={photo}>
      <div>
        <img
          src="/cofre-dos-virais/despertador.webp"
          loading="lazy"
          alt="Personagem em 3D assustado com o despertador marcando dez horas."
        />
        <img
          src="/cofre-dos-virais/esboco.webp"
          loading="lazy"
          alt="Esboço a lápis da mesma cena."
          style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
        />
        <span>Esboço</span>
        <span>Cena 3D</span>
        <i style={{ left: split + "%" }}>
          <MoveHorizontal size={25} aria-hidden />
        </i>
        <input
          type="range"
          aria-label="Comparar esboço e cena 3D"
          min="0"
          max="100"
          value={split}
          onPointerDown={() => {
            touched.current = true;
          }}
          onChange={(e) => {
            touched.current = true;
            setSplit(Number(e.target.value));
          }}
        />
      </div>
      <figcaption>
        Arraste para comparar as duas ilustrações do treino.
      </figcaption>
    </figure>
  );
}

export function Pay({
  href,
  name,
  value,
}: {
  href: string;
  name: string;
  value: number;
}) {
  const [target, setTarget] = useState(href);
  useEffect(() => {
    if (!href) return;
    const link = new URL(href);
    const params = new URLSearchParams(location.search);
    for (const key of [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ]) {
      const val = params.get(key);
      if (val) link.searchParams.set(key, val.slice(0, 180));
    }
    setTarget(link.href);
  }, [href]);
  return (
    <a className={s.go} href={target}>
      Quero o {name} por R$ {value.toFixed(2).replace(".", ",")}{" "}
      <ArrowRight size={19} aria-hidden />
    </a>
  );
}
