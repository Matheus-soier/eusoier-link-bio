import { META_PIXEL_ID, product } from "./meta";

// O navegador executa este trecho no HTML inicial, antes da hidratação.
// Só constantes do produto entram no script. Os parâmetros da URL ficam fora.
export function MetaPixel({
  value,
  name = product.content_name,
  id = "cofre-dos-virais",
}: {
  value: number;
  name?: string;
  id?: string;
}) {
  const content = {
    ...product,
    content_name: name,
    content_ids: [id],
    value,
  };
  return (
    <script
      id="cofre-meta-pixel"
      dangerouslySetInnerHTML={{
        __html: `
          (function (w, d, id, content) {
            if (w.__cofrePixelStarted) return;
            w.__cofrePixelStarted = true;

            // Bootstrap assíncrono do SDK da Meta.
            if (!w.fbq) {
              var fbq = w.fbq = function () {
                if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
                else fbq.queue.push(arguments);
              };
              if (!w._fbq) w._fbq = fbq;
              fbq.push = fbq;
              fbq.loaded = true;
              fbq.version = "2.0";
              fbq.queue = [];
              var script = d.createElement("script");
              script.async = true;
              script.src = "https://connect.facebook.net/en_US/fbevents.js";
              d.head.appendChild(script);
            }

            w.fbq("set", "autoConfig", false, id);
            w.fbq("init", id);
            w.fbq("track", "PageView", content);
            w.fbq("track", "ViewContent", content);
          })(window, document, "${META_PIXEL_ID}", ${JSON.stringify(content)});
        `,
      }}
    />
  );
}
