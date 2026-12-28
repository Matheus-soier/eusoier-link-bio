"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
  }, [consent]);

  function choose(value: Consent) {
    saveConsent(value);
    setPreferences(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  if (consent !== null && !preferences) return null;
  const notice = (
    <aside
      className={s.notice}
      data-preferences={preferences}
      aria-label="Cookies de publicidade"
    >
      <p>
        Usar cookies da Meta para medir anúncios?{" "}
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

  // No primeiro acesso, o aviso acompanha a oferta. A revisão abre junto ao rodapé.
  const slot = !preferences && document.getElementById("cofre-aviso");
  return slot ? createPortal(notice, slot) : notice;
}
