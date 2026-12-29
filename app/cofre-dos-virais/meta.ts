// Identificador público do pixel-sinapse. A LP não usa credenciais de servidor.
export const META_PIXEL_ID = "937712955463036";
export const product = {
  content_name: "Cofre dos Virais",
  content_type: "product",
  currency: "BRL",
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function subscribeCampaign(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("pageshow", update);
  };
}

export function checkoutUrl(href: string, search: string) {
  if (!search) return href;
  const checkout = new URL(href);
  for (const [key, value] of new URLSearchParams(search)) {
    if (key === "fbclid" || /^utm_.+/i.test(key)) {
      checkout.searchParams.append(key, value);
    }
  }
  return checkout.href;
}

export function trackCheckout(href: string, value: number) {
  const offer = new URL(href).pathname.slice(1);
  try {
    window.fbq?.("track", "InitiateCheckout", {
      ...product,
      checkout_stage: "lp_click",
      offer_id: offer,
      content_ids: [offer],
      value,
    });
  } catch {
    // Falhas da biblioteca de anúncios não devem interferir no link da Hubla.
  }
}
