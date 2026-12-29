"use client";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from "react";
import {
  ArrowRight,
  Check,
  LockKeyhole,
  MoveHorizontal,
  Play,
  X,
} from "lucide-react";
import s from "./cofre.module.css";
import u from "./upgrade.module.css";
import { checkoutUrl, subscribeCampaign, trackCheckout } from "./meta";

export function Effects() {
  useEffect(() => {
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
    return () => observer.disconnect();
  }, []);
  return null;
}

export function Demo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [manual, setManual] = useState(false);
  const [failed, setFailed] = useState(false);

  function play(video: HTMLVideoElement) {
    setFailed(false);
    void video.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setManual(true);
    });
  }

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function preference() {
      if (!video) return;
      video.loop = !motion.matches;
      if (motion.matches) video.pause();
      setManual(motion.matches);
    }
    preference();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.3) video.pause();
        else if (!motion.matches) play(video);
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    motion.addEventListener("change", preference);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", preference);
    };
  }, []);

  return (
    <figure className={s.clip}>
      <video
        ref={ref}
        width={720}
        height={1280}
        muted
        loop
        playsInline
        preload="none"
        poster="/cofre-dos-virais/da-foto-a-cena.webp?v=perfil"
        src="/cofre-dos-virais/da-foto-a-cena.mp4?v=perfil"
        aria-label="Na foto de perfil, estou de boné azul e moletom preto. A imagem vira meu personagem 3D. Na cena de Volta pra casa, dou um abraço no Farofa."
        onPlaying={() => setManual(false)}
        onPause={(e) => {
          if (!e.currentTarget.loop) setManual(true);
        }}
        onError={() => {
          setFailed(true);
          setManual(true);
        }}
      />
      {manual && (
        <button
          type="button"
          onClick={() => {
            const video = ref.current;
            if (!video) return;
            if (failed) video.load();
            play(video);
          }}
        >
          <Play size={18} fill="currentColor" aria-hidden />
          {failed ? "Tentar de novo" : "Ver demonstração"}
        </button>
      )}
      <figcaption>
        Da minha foto à cena de <strong>Volta pra casa</strong>.
      </figcaption>
    </figure>
  );
}

export function Compare() {
  const [split, setSplit] = useState(44);
  const touched = useRef(false);
  const photo = useRef<HTMLElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function moveDivider(event: PointerEvent<HTMLDivElement>) {
    const { currentTarget, clientX, clientY, pointerId } = event;
    if (!event.isPrimary || !currentTarget.hasPointerCapture(pointerId)) return;

    // Wait for a tap or a horizontal gesture before changing a touch user's view.
    if (touchStart.current) {
      const dx = Math.abs(clientX - touchStart.current.x);
      const dy = Math.abs(clientY - touchStart.current.y);
      if (dy > dx && dy > 4) return;
      if (dx < 4 && event.type === "pointermove") return;
      touchStart.current = null;
    }

    const { left, width } = currentTarget.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (clientX - left) / width));
    setSplit(Math.round(fraction * 1000) / 10);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    touched.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    if (event.pointerType === "touch") {
      touchStart.current = { x: event.clientX, y: event.clientY };
    } else {
      touchStart.current = null;
      slider.current?.focus({ preventScroll: true });
      moveDivider(event);
    }
  }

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
      <div
        style={{ "--split": split + "%" } as CSSProperties}
        onPointerDown={startDrag}
        onPointerMove={moveDivider}
        onPointerUp={moveDivider}
      >
        <img
          src="/cofre-dos-virais/despertador.webp"
          loading="lazy"
          alt="Personagem em 3D assustado com o despertador marcando dez horas."
        />
        <img
          src="/cofre-dos-virais/esboco.webp"
          loading="lazy"
          alt="Esboço a lápis da mesma cena."
        />
        <span hidden={split < 24}>Esboço</span>
        <span hidden={split > 76}>Cena 3D</span>
        <i aria-hidden />
        <MoveHorizontal aria-hidden />
        <input
          ref={slider}
          type="range"
          aria-label="Comparar esboço e cena 3D"
          aria-valuetext={`${Math.round(split)}% esboço, ${100 - Math.round(split)}% cena 3D`}
          min="0"
          max="100"
          step="any"
          value={split}
          onFocus={() => {
            touched.current = true;
          }}
          onChange={(e) => {
            touched.current = true;
            setSplit(Number(e.target.value));
          }}
        />
      </div>
      <figcaption>
        Arraste e compare as duas versões de <strong>O Despertador</strong>.
      </figcaption>
    </figure>
  );
}

function price(value: number) {
  return "R$ " + value.toFixed(2).replace(".", ",");
}

type Upgrade = {
  href: string;
  regularPrice: number;
  value: number;
};

export function Pay({
  href,
  name,
  value,
  upgrade,
}: {
  href: string;
  name: string;
  value: number;
  upgrade?: Upgrade;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useSyncExternalStore(
    subscribeCampaign,
    () => window.location.search,
    () => "",
  );

  function checkout(url: string, amount: number, showOffer = false) {
    function follow(event: MouseEvent<HTMLAnchorElement>) {
      if (event.defaultPrevented || event.altKey || event.button > 1) return;
      const modal = dialog.current;
      if (
        showOffer &&
        modal?.showModal &&
        event.button === 0 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey
      ) {
        event.preventDefault();
        modal.showModal();
        modal.scrollTop = 0;
        return;
      }
      trackCheckout(url, amount);
    }
    return {
      href: checkoutUrl(url, search),
      onClick: follow,
      onAuxClick: follow,
    };
  }

  return (
    <>
      <a
        className={s.go}
        {...checkout(href, value, !!upgrade)}
        aria-haspopup={upgrade ? "dialog" : undefined}
      >
        Quero o {name} por {price(value)} <ArrowRight size={19} aria-hidden />
      </a>
      {upgrade && (
        <dialog
          className={u.modal}
          ref={dialog}
          aria-labelledby="titulo-oferta"
          aria-describedby="preco-oferta"
          onClick={(event) => {
            if (event.target === event.currentTarget)
              event.currentTarget.close();
          }}
        >
          <div>
            <button
              type="button"
              aria-label="Fechar oferta"
              className={u.close}
              onClick={() => dialog.current?.close()}
            >
              <X size={20} strokeWidth={2.5} aria-hidden />
            </button>
            <img
              alt="Cofre dos Virais • Completo"
              width="960"
              height="504"
              src="/cofre-dos-virais/completo.webp"
              className={u.art}
              fetchPriority="low"
            />
            <div className={u.copy}>
              <h3 id="titulo-oferta">
                Espera. O módulo Ganhar Dinheiro só vem no Completo.
              </h3>
              <p>Leve tudo por mais R$ {Math.round(upgrade.value - value)}.</p>
              <ul>
                <li>
                  <Check aria-hidden />
                  25 aulas, incluindo as 13 do Básico
                </li>
                <li>
                  <Check aria-hidden />
                  Mensagens pra clientes e marcas
                </li>
                <li>
                  <Check aria-hidden />
                  Plano de 30 dias
                </li>
              </ul>
              <div className={u.price} id="preco-oferta">
                <span className="sr-only">De</span>
                <s>{price(upgrade.regularPrice)}</s>
                <span className="sr-only">por</span>
                <strong>{price(upgrade.value)}</strong>
              </div>
              <a
                className={s.go + " " + u.accept}
                {...checkout(upgrade.href, upgrade.value)}
              >
                Quero o Completo por {price(upgrade.value)}{" "}
                <ArrowRight size={19} aria-hidden />
              </a>
              <a className={u.keep} {...checkout(href, value)}>
                Continuar com o Básico por {price(value)}
              </a>
              <small>
                <LockKeyhole size={13} aria-hidden /> Pagamento único
              </small>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
