import { useSyncExternalStore } from "react";

// Identificador público do pixel-sinapse. A LP não usa credenciais de servidor.
export const META_PIXEL_ID = "937712955463036";
const KEY = "cofre-marketing-consent-v1";
const CHANGE = "cofre:marketing-consent";
export type Consent = "accepted" | "declined";
let temporary: Consent | undefined;

function readConsent(): Consent | null {
  if (temporary) return temporary;
  try {
    const choice = localStorage.getItem(KEY);
    if (choice === "accepted" || choice === "declined") return choice;
  } catch {
    // Sem acesso ao armazenamento, a escolha vale apenas neste documento.
  }
  return null;
}

export function saveConsent(choice: Consent) {
  try {
    localStorage.setItem(KEY, choice);
    temporary = undefined;
  } catch {
    temporary = choice;
  }
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(update: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === KEY || event.key === null) update();
  }
  window.addEventListener(CHANGE, update);
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener(CHANGE, update);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", update);
  };
}

export function useConsent() {
  // undefined durante o SSR, null quando o visitante ainda não escolheu.
  return useSyncExternalStore<Consent | null | undefined>(
    subscribe,
    readConsent,
    () => undefined,
  );
}

function checkoutSearch() {
  const params = new URLSearchParams(location.search);
  const campaign = new URLSearchParams();
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ]) {
    const val = params.get(key);
    if (val) campaign.set(key, val.slice(0, 180));
  }
  if (readConsent() === "accepted") {
    const clicks = params.getAll("fbclid");
    if (clicks.length === 1 && /^[A-Za-z0-9_-]{1,512}$/.test(clicks[0])) {
      campaign.set("fbclid", clicks[0]);
    }
  }
  return campaign.size ? "?" + campaign.toString() : "";
}

export function useCheckoutSearch() {
  return useSyncExternalStore(subscribe, checkoutSearch, () => "");
}

type Command = (...args: unknown[]) => void;
type Pixel = Command & {
  callMethod?: Command;
  queue: unknown[][];
  push: Command;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

function loadPixel() {
  if (window.fbq) return window.fbq;
  const fbq: Pixel = function (...args) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  };
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq ??= fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  return fbq;
}

function clearMetaCookies() {
  try {
    for (const cookie of ["_fbp", "_fbc"]) {
      const expired = cookie + "=; Max-Age=0; Path=/";
      document.cookie = expired;
      if (location.hostname.endsWith(".matheussoier.com")) {
        document.cookie = expired + "; Domain=matheussoier.com";
      }
    }
  } catch {
    // O navegador pode impedir até a remoção de cookies.
  }
}

const product = { content_name: "Cofre dos Virais", content_type: "product" };
let granted = false;
let initialized = false;

export function syncPixel(choice: Consent | null) {
  if (choice !== "accepted") {
    if (granted) {
      granted = false;
      const fbq = window.fbq;
      // Se a biblioteca ainda estiver baixando, descarte os eventos pendentes.
      if (fbq && !fbq.callMethod && Array.isArray(fbq.queue)) {
        fbq.queue = fbq.queue.filter(
          ([action]) => action !== "track" && action !== "trackCustom",
        );
      }
      fbq?.("consent", "revoke");
      clearMetaCookies();
    }
    return;
  }
  if (granted) return;
  const fbq = loadPixel();
  fbq("consent", "grant");
  granted = true;
  if (initialized) return;
  initialized = true;
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
  fbq("track", "ViewContent", {
    ...product,
    content_ids: ["cofre-dos-virais"],
  });
}

export function trackCheckout(href: string, value: number) {
  if (readConsent() !== "accepted") return;
  const offer = new URL(href).pathname.slice(1);
  syncPixel("accepted");
  window.fbq?.("trackCustom", "CheckoutClick", {
    ...product,
    offer_id: offer,
    content_ids: [offer],
    value,
    currency: "BRL",
  });
}
