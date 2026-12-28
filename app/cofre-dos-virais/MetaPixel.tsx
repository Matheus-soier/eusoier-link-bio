"use client";

import { useEffect, useRef, useState } from "react";
import { saveConsent, syncPixel, useConsent, type Consent } from "./meta";
import s from "./meta.module.css";

const OPEN = "cofre:cookie-preferences";

export function CookiePreferences() {
  return (
    <button
      type="button"
      className={s.preferences}
      onClick={() => window.dispatchEvent(new Event(OPEN))}
    >
      Preferências de cookies
    </button>
  );
}

export function MetaPixel() {
  const consent = useConsent();
  const [preferences, setPreferences] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const firstButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function open() {
      opener.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setPreferences(true);
    }
    window.addEventListener(OPEN, open);
    return () => window.removeEventListener(OPEN, open);
  }, []);

  useEffect(() => {
    if (preferences) firstButton.current?.focus({ preventScroll: true });
  }, [preferences]);

  useEffect(() => {
    if (consent !== undefined) syncPixel(consent);
    if (consent !== null) return;
    // Ao começar a rolar, o aviso fica no rodapé e libera a tela para os CTAs.
    const update = () => setAtTop(window.scrollY < 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [consent]);

  function choose(value: Consent) {
    saveConsent(value);
    setPreferences(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  if (consent !== null && !preferences) return null;
  return (
    <aside
      className={s.notice}
      data-pinned={preferences || atTop}
      aria-label="Cookies de publicidade"
    >
      <p>
        Podemos usar cookies do Pixel da Meta para medir anúncios?{" "}
        <a
          href="/cofre-dos-virais/politica-de-privacidade"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacidade
        </a>
      </p>
      <div>
        <button
          type="button"
          ref={firstButton}
          onClick={() => choose("declined")}
        >
          Recusar
        </button>
        <button type="button" onClick={() => choose("accepted")}>
          Aceitar
        </button>
      </div>
    </aside>
  );
}
