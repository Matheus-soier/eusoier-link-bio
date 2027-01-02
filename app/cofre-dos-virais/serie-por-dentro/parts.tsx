"use client";

import { ArrowRight, Volume2 } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { checkoutUrl, subscribeCampaign } from "../meta";
import { checkout, media, price } from "./content";
import s from "./serie.module.css";

export function Buy({ children }: { children: React.ReactNode }) {
  const search = useSyncExternalStore(
    subscribeCampaign,
    () => window.location.search,
    () => "",
  );
  return (
    <a
      className={s.buy}
      href={checkoutUrl(checkout, search)}
      data-compra=""
      onClick={() => {
        try {
          // Evento próprio: não entra na conta do InitiateCheckout das campanhas.
          window.fbq?.("trackCustom", "UpsellSerieClique", {
            value: price,
            currency: "BRL",
          });
        } catch {
          // O link funciona mesmo se o Pixel falhar.
        }
      }}
    >
      {children}
      <ArrowRight size={20} strokeWidth={2.6} aria-hidden />
    </a>
  );
}

// Sem som, repete a cena do Farofa até os 10,2 milhões (em segundos do vídeo).
const teaser = { from: 8.9, to: 17.1 };

// Começa mudo. O toque volta pro início, com som e controles.
export function Presentation() {
  const ref = useRef<HTMLVideoElement>(null);
  const [listening, setListening] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    video.muted = true;
    video.currentTime = teaser.from;
    void video.play().catch(() => {
      // Sem autoplay, a capa e o botão continuam na tela.
    });
  }, []);

  function listen() {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    setListening(true);
    void video.play();
    video.focus();
  }

  return (
    <div className={s.player}>
      <video
        ref={ref}
        src={media + "/apresentacao.mp4"}
        poster={media + "/apresentacao.webp"}
        width={1280}
        height={720}
        muted={!listening}
        onTimeUpdate={(event) => {
          const video = event.currentTarget;
          if (!listening && video.currentTime > teaser.to)
            video.currentTime = teaser.from;
        }}
        controls={listening}
        playsInline
        preload="metadata"
        aria-label="Matheus apresenta A Série por Dentro"
      >
        <track
          kind="captions"
          srcLang="pt-BR"
          label="Português"
          src={media + "/apresentacao.vtt"}
        />
      </video>
      {!listening && (
        <button type="button" onClick={listen}>
          <span>
            <Volume2 size={22} strokeWidth={2.4} aria-hidden />
            Toque pra ouvir
          </span>
        </button>
      )}
    </div>
  );
}

export function Sketch() {
  const [cut, setCut] = useState(52);
  return (
    <div
      className={s.sketch}
      style={{ "--cut": cut + "%" } as React.CSSProperties}
    >
      <img
        src={media + "/vo-cena.webp"}
        width={576}
        height={1024}
        loading="lazy"
        alt="Cena pronta: a vó Zefa corre com a vassoura, e o anjo puxa o avental dela"
      />
      <img
        className={s.over}
        src={media + "/vo-rascunho.webp"}
        width={576}
        height={1024}
        loading="lazy"
        alt="Rascunho em cinza da mesma cena"
      />
      <i aria-hidden />
      <input
        type="range"
        min={0}
        max={100}
        value={cut}
        onChange={(event) => setCut(Number(event.target.value))}
        aria-label="Comparar o rascunho com a cena pronta"
      />
      <span aria-hidden>Rascunho</span>
      <span aria-hidden>Cena</span>
    </div>
  );
}

// Aparece quando nenhum botão de compra da página está visível.
export function Bar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      }
      setShow(visible.size === 0);
    });
    document
      .querySelectorAll("main [data-compra]:not([data-barra] *)")
      .forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, []);
  return (
    <div className={s.bar} data-barra="" data-show={show} inert={!show}>
      <div>
        <p>
          <strong>A Série por Dentro</strong>
          R$ 97, uma vez só
        </p>
        <Buy>Quero a série</Buy>
      </div>
    </div>
  );
}
